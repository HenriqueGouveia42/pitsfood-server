import type { GetPlansUseCase } from "./GetPlansUseCase.js";
import type { IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class GetPlansController implements IController {
    constructor(
        private getPlansUseCase: GetPlansUseCase
    ){}

    handle = async (): Promise<IHttpResponse> => {

        const plans = await this.getPlansUseCase.execute();

        return {
            statusCode: 200,
            body: plans
        }
    }
}
