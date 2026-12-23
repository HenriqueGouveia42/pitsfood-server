import type { GetPhysicalBIllCodesUseCase } from "./GetPhysicalBIllCodesUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class GetPhysicalBIllCodesController implements IController{

    constructor(
        private getPhysicalBIllCodesUseCase: GetPhysicalBIllCodesUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {

        const store_id: string = req.user.store_id;

        const codes = await this.getPhysicalBIllCodesUseCase.execute({ store_id });

        return {
            statusCode: 200,
            body: codes
        }

    }
}