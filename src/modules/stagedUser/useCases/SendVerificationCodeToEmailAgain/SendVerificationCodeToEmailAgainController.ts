import type { SendVerificationCodeToEmailAgainUseCase } from "./SendVerificationCodeToEmailAgainUsecase.js";
import type { IController, IHttpRequest, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type SendVerificationCodeToEmailAgainControllerInputDTO = {
    email: string;
}

export class SendVerificationCodeToEmailAgainController implements IController {

    constructor(
        private sendVerificationCodeToEmailAgainUseCase: SendVerificationCodeToEmailAgainUseCase
    ) {}

    handle = async (req: IHttpRequest<SendVerificationCodeToEmailAgainControllerInputDTO>): Promise<IHttpResponse> => {

        const { email } = req.body;

        await this.sendVerificationCodeToEmailAgainUseCase.execute({ email });

        return {
            statusCode: 200,
            body: { message: "Novo codigo enviado com sucesso" }
        };
    }
}
