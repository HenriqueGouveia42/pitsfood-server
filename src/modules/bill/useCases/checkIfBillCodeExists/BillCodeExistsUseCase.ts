import type { IBillRepository } from "../../repositories/interfaces/bill.repository.interface.js";

type RequestDTO = {
    store_id: string,
    gtin_code: string
}

export class BillCodeExistsUseCase{

    constructor(
        private billRep: IBillRepository
    ){}

    async execute({ store_id, gtin_code }: RequestDTO): Promise<boolean>{

        return this.billRep.physicalBillWithThisGtinCodeExists(gtin_code, store_id);

    }

}