import { UpdateUserStatusUseCase } from "./UpdateUserStatusUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class UpdateUserStatusController implements IController
 {
    constructor(private updateUserStatusUseCase: UpdateUserStatusUseCase) {}

    handle = async (req: IAuthenticatedHttpRequest<
        { active: boolean },
        { target_user_id: string }
        >): Promise<IHttpResponse> => {
        
        const { target_user_id } = req.params!;
        const { active } = req.body!;

        await this.updateUserStatusUseCase.execute({
            target_user_id,
            modifier_user_id: req.user.id,
            modifier_user_store_id: req.user.store_id,
            active,
        });

        return {
            statusCode: 200,
            body: {
                message: "Status atualizado com sucesso"
            }
        }

    }
}