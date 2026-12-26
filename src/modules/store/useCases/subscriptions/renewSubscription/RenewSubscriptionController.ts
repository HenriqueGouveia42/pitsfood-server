import { RenewSubscriptionUseCase } from "./RenewSubscriptionUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class RenewSubscriptionController implements IController {
    constructor(
        private renewSubscriptionUseCase: RenewSubscriptionUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {
        
        const store_id = req.user.store_id;
        const user_id = req.user.id;

        // Retorna o resultado (QR Code, Copia e Cola, ID da fatura)
        const result = await this.renewSubscriptionUseCase.execute({ 
            store_id, 
            user_id 
        });

        return {
            statusCode: 200,
            body: result
        }
    }
}