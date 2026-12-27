// src/modules/sale/services/CloseSaleService.ts
import { PubSubChannels } from "../../../shared/constants/pub-sub-channels.js";
import type { IEventPublisher } from "../../../shared/providers/interfaces/eventPublisher/IEventPublisher.js";
import type { IUnitOfWork, ITransactionRepositories } from "../../../shared/infra/uow/interface/uow.interface.js";
import type { Sale } from "../entities/sale.js";
import type { Bill } from "../../bill/entities/bill.js";
import { AppError } from "../../../shared/errors/AppError.js";

type CloseSaleRepos = Pick<ITransactionRepositories, "saleRepository" | "billRepository" | "productRepository" | "physicalBillRepository">;

export interface ICloseSaleRequest {
    store_id: string;
    billCodesToClose: string[];
    buildSale: (openBills: Bill[]) => Sale; // recebe as comandas já bloqueadas e monta a venda
}

/*
    Dentro da transação:
        1. Bloqueia os cartões físicos: nenhum item entra nas comandas até a venda terminar.
           Sempre em ordem (sort), para dois caixas com as mesmas comandas não travarem um ao outro
        2. Só então lê as comandas abertas e monta a venda
        3. Persiste a venda
        4. Fecha as comandas
        5. Baixa o estoque em lote, somando as quantidades por produto

    Depois do commit:
        6. Publica o evento para atualizar as telas em tempo real
*/

export class CloseSaleService {
    
    constructor(
        private uow: IUnitOfWork,
        private eventPublisher: IEventPublisher
    ) {}

    async execute({ store_id, billCodesToClose, buildSale }: ICloseSaleRequest): Promise<Sale> {

        const sale: Sale = await this.uow.transaction<Sale, CloseSaleRepos>(async (repositories) => {

            // 1.
            for (const code of [...billCodesToClose].sort()) {
                const physicalBillExists: boolean = await repositories.physicalBillRepository.lockByCode(code, store_id);
                if (!physicalBillExists) throw new AppError(`Não existe uma comanda física de número ${code} no sistema`, 404, "BILL_NOT_FOUND");
            }

            // 2.
            const openBills: Bill[] = await repositories.billRepository.getManyOpenBillsByCodes(billCodesToClose, store_id);
            const newSale: Sale = buildSale(openBills);

            // 3.
            await repositories.saleRepository.makeSale(newSale);

            // 4.
            await repositories.billRepository.closeBills(store_id, billCodesToClose, new Date());

            // 5.
            const stockToDecrement: Map<string, number> = new Map<string, number>();

            for (const item of newSale.items) {
                const currentQuantity: number = stockToDecrement.get(item.product_id) || 0;
                stockToDecrement.set(item.product_id, currentQuantity + item.quantity);
            }

            const decrementsArray = Array.from(stockToDecrement.entries()).map(([product_id, quantity]) => ({
                product_id,
                quantity
            }));

            await repositories.productRepository.bulkDecrementProductStock(store_id, decrementsArray);

            return newSale;
        });

        // 6.
        if (billCodesToClose.length > 0) {
            this.eventPublisher.publish(PubSubChannels.Store.BILL_UPDATES(store_id), {
                event: "BILLS_CLOSED",
                bills_codes: billCodesToClose
            });
        }

        return sale;
    }
}
