import { UpdateUserDataUseCase } from "./UpdateUserDataUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export interface IRequestController {
    name?: string;
    password?: string;
    active?: boolean;
}

export class UpdateUserDataController implements IController {

    constructor(
        private updateUserDataUseCase: UpdateUserDataUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<IRequestController, { target_user_id: string }>): Promise<IHttpResponse> => {

        const { target_user_id } = req.params!;
        const { name, password, active } = req.body!;

        await this.updateUserDataUseCase.execute({
            target_user_id,
            modifier_user_id: req.user.id,
            modifier_user_store_id: req.user.store_id,
            name,
            password,
            active,
        });

        return {
            statusCode: 200,
            body: {
                message: "Usuario atualizado com sucesso"
            }
        }
    }
}
