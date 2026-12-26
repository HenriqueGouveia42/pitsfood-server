import type { UpdateStoreDataUseCase } from "./UpdateStoreDataUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class UpdateStoreDataController implements IController {
    constructor(
        private updateStoreDataUseCase: UpdateStoreDataUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<{ new_name: string }>): Promise<IHttpResponse> => {

        const { new_name } = req.body!;
        const store_id: string = req.user.store_id;

        await this.updateStoreDataUseCase.execute({ store_id, new_name });

        return {
            statusCode: 200,
            body: {
                message: "Atualizado com sucesso"
            }
        }
    }
}
