import { FindAllOpenBillsUseCase } from "./FindAllOpenBillsUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class FindAllOpenBillsController implements IController {
    
    constructor(
        private findAllOpenBillsUseCase: FindAllOpenBillsUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {
        
        const store_id = req.user.store_id;

        const openBills = await this.findAllOpenBillsUseCase.execute(store_id);

        return {
            statusCode: 200,
            body: openBills
        }

    }
}