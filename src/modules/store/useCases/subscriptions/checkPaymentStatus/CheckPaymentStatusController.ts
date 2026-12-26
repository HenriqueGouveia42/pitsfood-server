import type { CheckPaymentStatusUseCase } from "./CheckPaymentStatusUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class CheckPaymentStatusController implements IController {
    constructor(
        private checkPaymentStatusUseCase: CheckPaymentStatusUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<unknown, { invoice_id: string }>): Promise<IHttpResponse> => {

        const { invoice_id } = req.params!;
        const store_id: string = req.user.store_id;

        const statusData = await this.checkPaymentStatusUseCase.execute({
            invoice_id,
            store_id
        });

        return {
            statusCode: 200,
            body: statusData
        }
    }
}
