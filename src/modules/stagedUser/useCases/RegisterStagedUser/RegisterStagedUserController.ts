import type { RegisterStagedUserUseCase } from "./RegisterStagedUserUseCase.js";
import type { IController, IHttpRequest, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type RegisterStagedUserControllerInputDTO = {
    email: string;
    username: string;
    password: string;
    cpf_cnpj: string;
    phone: string | null;
}

export class RegisterStagedUserController implements IController {

    constructor(
        private registerStagedUserUseCase: RegisterStagedUserUseCase
    ) {}

    handle = async (req: IHttpRequest<RegisterStagedUserControllerInputDTO>): Promise<IHttpResponse> => {

        const { email, username, password, cpf_cnpj, phone } = req.body;

        await this.registerStagedUserUseCase.execute({
            email,
            username,
            password,
            cpf_cnpj,
            phone
        });

        return {
            statusCode: 200,
            body: { message: "Usuario staged criado com sucesso e codigo enviado por email" }
        };
    }
}
