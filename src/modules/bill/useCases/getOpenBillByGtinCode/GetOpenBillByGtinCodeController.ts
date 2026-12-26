import { GetOpenBillByGtinCodeUseCase } from "./GetOpenBillByGtinCodeUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class GetOpenBillByGtinCodeController implements IController {

    constructor(
        private getOpenBillByGtinCodeUseCase: GetOpenBillByGtinCodeUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<unknown, { bill_code_gtin: string }>): Promise<IHttpResponse> => {

        const { bill_code_gtin } = req.params;
        const store_id = req.user.store_id;
        const openBillResponseDto = await this.getOpenBillByGtinCodeUseCase.execute(bill_code_gtin, store_id);

        return {
            statusCode: 200,
            body: openBillResponseDto
        }

    }
}