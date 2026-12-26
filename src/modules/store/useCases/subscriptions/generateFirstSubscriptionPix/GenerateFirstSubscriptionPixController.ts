import type { GenerateFirstSubscriptionPixUseCase, IGenerateFirstSubscriptionPixUseCaseResponse } from "./GenerateFirstSubscriptionPixUseCase.js";
import type { SubscriptionPlan } from "../../../entities/store.enums.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class GenerateFirstSubscriptionPixController implements IController {

    constructor(
        private generateFirstSubscriptionPixUseCase: GenerateFirstSubscriptionPixUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<{ plan: SubscriptionPlan }>): Promise<IHttpResponse> => {

        const { plan } = req.body!;

        const user_id = req.user.id;
        const store_id = req.user.store_id;

        const result: IGenerateFirstSubscriptionPixUseCaseResponse = await this.generateFirstSubscriptionPixUseCase.execute({
            store_id,
            user_id,
            plan
        });

        return {
            statusCode: 201,
            body: result
        }

    }
}