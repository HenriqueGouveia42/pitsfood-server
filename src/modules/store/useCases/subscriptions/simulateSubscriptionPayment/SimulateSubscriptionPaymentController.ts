import type { SimulateSubscriptionPaymentUseCase } from "./SimulateSubscriptionPaymentUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class SimulateSubscriptionPaymentController implements IController {
    constructor(
        private simulateSubscriptionPaymentUseCase: SimulateSubscriptionPaymentUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<{ invoice_id: string }>): Promise<IHttpResponse> => {

        const { invoice_id } = req.body!;
        const store_id: string = req.user.store_id;

        await this.simulateSubscriptionPaymentUseCase.execute({ invoice_id, store_id });

        return {
            statusCode: 200,
            body: {
                success: true
            }
        }
    }
}
