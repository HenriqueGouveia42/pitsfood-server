import type { CheckVerificationCodeStageUserUseCase } from "./CheckVerificationCodeStageUserUseCase.js"
import type { IController, IHttpRequest, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type CheckVerificationCodeStageUserControllerInputDTO = {
    email: string;
    verificationCode: string;
}

export class CheckVerificationCodeStageUserController implements IController {

    constructor(
        private checkVerificationCodeStageUserUseCase: CheckVerificationCodeStageUserUseCase
    ) {}

    handle = async (req: IHttpRequest<CheckVerificationCodeStageUserControllerInputDTO>): Promise<IHttpResponse> => {

        const { email, verificationCode } = req.body;

        await this.checkVerificationCodeStageUserUseCase.execute({ email, verificationCode });

        return {
            statusCode: 200,
            body: { message: "Usuario criado com sucesso" }
        };
    }
}
