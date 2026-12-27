import type { IUnitOfWork, ITransactionRepositories } from "../../../../shared/infra/uow/interface/uow.interface.js";
import { AppError } from "../../../../shared/errors/AppError.js";
import { Bill, type BuildBillProps } from "../../entities/bill.js";
import { Product } from "../../../product/entities/product.js";
import { DomainError } from "../../../../shared/errors/DomainError.js";
import { PubSubChannels } from "../../../../shared/constants/pub-sub-channels.js";
import type { IEventPublisher } from "../../../../shared/providers/interfaces/eventPublisher/IEventPublisher.js";

type AdditionRepos = Pick<ITransactionRepositories, 
    "billRepository" | "physicalBillRepository" | "productRepository"
>;

type product_gtin_quantity = {
    product_gtin: string,
    quantity: number
}

export interface IBatchAddItemsRequest {
    bill_code_gtin: string;
    user_id: string;
    store_id: string;
    products_gtins_quantities: product_gtin_quantity[];
}


export class BatchAddItemsUseCase {

    constructor(
        private uow: IUnitOfWork,
        private eventPublisher: IEventPublisher
    ) {}

    async execute({ bill_code_gtin, user_id, store_id, products_gtins_quantities }: IBatchAddItemsRequest): Promise<void> {

        await this.uow.transaction<void, AdditionRepos>(async (repositories) => {
            
            // Precisa vir ANTES de buscar a comanda aberta: é o que faz o segundo lançamento enxergar a comanda criada pelo primeiro
            const physicalBillCardExists: boolean = await repositories.physicalBillRepository.lockByCode(bill_code_gtin, store_id);
            if (!physicalBillCardExists){
                throw new AppError(`Não existe uma comanda física de número ${bill_code_gtin} no sistema`);
            } 

            const billArray: Bill | null = await repositories.billRepository.getOpenBillByCode(bill_code_gtin, store_id);
            const now_string = new Date().toISOString();

            let bill: Bill
            if (!billArray) { // Se for null
                const bill_id = crypto.randomUUID();
                const build_props: BuildBillProps = {
                    bill_id,
                    bill_code_gtin,
                    store_id,
                    now_string
                };
                bill = Bill.buildOpenedBill(build_props);
            } else {
                bill = billArray;
            }

            const gtinsToFetch: string[] = products_gtins_quantities.map(item => item.product_gtin);
            const productsArray: Product[] = await repositories.productRepository.findManySavedProductsByGtinCodes(gtinsToFetch, store_id);
            
            if (gtinsToFetch.length !== productsArray.length) 
                throw new AppError("Algum produto solicitado não existe ou está indisponível", 400, "PRODUCT_NOT_FOUND");

            const productsMap: Map<string, Product> = new Map<string, Product>();
            for (const p of productsArray) productsMap.set(p.gtin, p);

            for (const item of products_gtins_quantities) {
                const product: Product | undefined = productsMap.get(item.product_gtin);
                if (!product) throw new DomainError(`O produto com GTIN ${item.product_gtin} não foi encontrado no Map.`);

                const random_ids: string[] = Array.from({ length: item.quantity }, () => crypto.randomUUID());
                bill = bill.addProduct(product, item.quantity, store_id, user_id, now_string, random_ids);
            }

            await repositories.billRepository.upsertBill(bill);
        });

        const channel: string = PubSubChannels.Store.BILL_UPDATES(store_id);

        // disparo do evento (Redis Pub/Sub)
        const payload = {
            event: "BILL_UPDATED",
            bill_code: bill_code_gtin
        }

        this.eventPublisher.publish(channel, payload)
        
    }
}