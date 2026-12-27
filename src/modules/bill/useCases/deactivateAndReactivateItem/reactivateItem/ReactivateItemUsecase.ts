import { AppError } from "../../../../../shared/errors/AppError.js"
import type { IStoreRepository } from "../../../../store/repositories/interfaces/store.repository.interface.js"
import type { IUserRepository } from "../../../../user/repositories/interfaces/user.repository.interface.js"
import type { Bill } from "../../../entities/bill.js"
import type { IUnitOfWork, ITransactionRepositories } from "../../../../../shared/infra/uow/interface/uow.interface.js"
import { User } from "../../../../user/entities/user.js"
import type { Store } from "../../../../store/entities/store.js"
import { PubSubChannels } from "../../../../../shared/constants/pub-sub-channels.js"
import type { IEventPublisher } from "../../../../../shared/providers/interfaces/eventPublisher/IEventPublisher.js"

type ReactivateItemRepos = Pick<ITransactionRepositories, "billRepository" | "physicalBillRepository">;

export type inputDTO = {
    bill_id: string,
    bill_item_id: string,
    store_id: string,
    user_id: string,
}

/*
    Usecase para reativar um item que foi removido (desativado) de uma comanda específica

    1. Verificar se o usuario solicitante pertence a loja em questão
    2. Em uma transação: bloquear o cartão físico, reler a comanda e reativar o item
    3. Publicar o evento, depois do commit
*/

export class ReactivateItemUseCase {
    constructor(
        private uow: IUnitOfWork,
        private userRepository: IUserRepository,
        private storeRepository: IStoreRepository,
        private eventPublisher: IEventPublisher
    ){}

    public async execute(input: inputDTO) {

        const now: Date = new Date();

        const user: User | null = await this.userRepository.findSavedUserById(input.user_id);
        if(!user) throw new AppError("Usuario nao encontrado", 404, "USER_NOT_FOUND");

        const store: Store | null = await this.storeRepository.findSavedStoreById(input.store_id);
        if(!store) throw new AppError("Loja nao encontrada", 404, "STORE_NOT_FOUND");

        if(!user.storeId && (store.ownerId !== user.id)) throw new AppError("Inconsistencia usuario-loja", 403, "STORE_MISMATCH"); 
        if(user.storeId && (user.storeId !== store.id)) throw new AppError("Inconsistencia usuario-loja", 403, "STORE_MISMATCH");

        const updated_bill: Bill = await this.uow.transaction<Bill, ReactivateItemRepos>(async (repositories) => {

            // 1. Descobre qual cartão físico bloquear. A busca não filtra por loja, por isso a conferência
            const bill_to_lock: Bill | null = await repositories.billRepository.findBillByBillId(input.bill_id);
            if(!bill_to_lock || bill_to_lock.store_id !== store.id) throw new AppError("Comanda nao encontrada", 404, "BILL_NOT_FOUND");

            // 2. Bloqueia o cartão: se o caixa estiver fechando a comanda, espera a venda terminar
            const physicalBillExists: boolean = await repositories.physicalBillRepository.lockByCode(bill_to_lock.bill_code, store.id);
            if(!physicalBillExists) throw new AppError("Comanda nao encontrada", 404, "BILL_NOT_FOUND");

            // 3. Lê de novo: a comanda pode ter mudado enquanto esperávamos o bloqueio
            const bill: Bill | null = await repositories.billRepository.findBillByBillId(input.bill_id);
            if(!bill) throw new AppError("Comanda nao encontrada", 404, "BILL_NOT_FOUND");

            // 4. A entidade verifica se a comanda está aberta, se o item existe e se ele está mesmo removido
            const bill_with_item: Bill = bill.reactivateProduct(input.bill_item_id, now.toISOString());

            await repositories.billRepository.reactivateItem(
                store.id,
                input.bill_id,
                input.bill_item_id,
                now
            );

            return bill_with_item;
        });

        const channel: string = PubSubChannels.Store.BILL_UPDATES(store.id);

        const payload = {
            event: "BILL_UPDATED",
            bill_code: updated_bill.bill_code
        };

        this.eventPublisher.publish(channel, payload);
    }
}