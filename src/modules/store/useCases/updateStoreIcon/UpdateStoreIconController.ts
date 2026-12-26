import type { UpdateStoreIconUseCase } from "./UpdateStoreIconUseCase.js";
import type { IAuthenticatedFileHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class UpdateStoreIconController implements IController {
    constructor(
        private updateStoreIconUseCase: UpdateStoreIconUseCase
    ) {}

    handle = async (req: IAuthenticatedFileHttpRequest): Promise<IHttpResponse> => {

        const store_id: string = req.user.store_id;
        const user_id: string = req.user.id;

        const icon_url: string = await this.updateStoreIconUseCase.execute({
            store_id,
            user_id,
            icon_file: req.file
        });

        return {
            statusCode: 200,
            body: { icon_url }
        }
    }
}
