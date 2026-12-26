import { BillCodeExistsUseCase } from "./BillCodeExistsUseCase.js"
import { AppError } from "../../../../shared/errors/AppError.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class BillCodeExistsController implements IController {

    constructor(
        private billCodeExistsUseCase: BillCodeExistsUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<unknown, { bill_code_gtin: string }>): Promise<IHttpResponse> => {

      
        const { bill_code_gtin } = req.params;

        const store_id = req.user.store_id;
        
        const billExists: boolean = await this.billCodeExistsUseCase.execute({
            store_id,
            gtin_code: bill_code_gtin
        });

        if(!billExists) throw new AppError(`Comanda com o codigo: ${bill_code_gtin} nao existe`, 404, "BILL_NOT_FOUND");

        return {
            statusCode: 200,
            body: {
                message: "Comanda existe no sistema!"
            }
        }
    
    }
}