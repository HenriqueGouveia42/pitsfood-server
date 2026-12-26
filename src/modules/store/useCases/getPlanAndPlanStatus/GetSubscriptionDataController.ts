import { GetSubscriptionDataUseCase } from "./GetSubscriptionDataUseCase.js"
import type { useCaseResponseDTO } from "./GetSubscriptionDataUseCase.js"
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class GetSubscriptionDataController implements IController{
    
    constructor(
        private getSubscriptionDataUseCase: GetSubscriptionDataUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest ): Promise<IHttpResponse> => {

        const store_id: string = req.user.store_id;

        const response: useCaseResponseDTO = await this.getSubscriptionDataUseCase.execute({store_id});

        return {
            statusCode: 200,
            body: response
        }
    }
}