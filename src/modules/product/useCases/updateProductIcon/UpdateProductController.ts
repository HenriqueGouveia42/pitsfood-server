import type { UpdateProductIconUseCase } from "./UpdateProductIconUseCase.js";
import type { IAuthenticatedFileHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class UpdateProductIconController implements IController {

    constructor(
        private updateProductIconUseCase: UpdateProductIconUseCase
    ) {}

    handle = async (req: IAuthenticatedFileHttpRequest<unknown, { product_id: string }>): Promise<IHttpResponse> => {

        const icon_url: string = await this.updateProductIconUseCase.execute({
            product_id: req.params!.product_id,
            store_id: req.user.store_id,
            user_id_trying_to_update: req.user.id,
            icon_file: req.file
        });

        return {
            statusCode: 200,
            body: { icon_url }
        };
    }
}
