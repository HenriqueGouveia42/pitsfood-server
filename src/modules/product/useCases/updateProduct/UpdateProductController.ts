import type { UpdateProductUseCase } from "./UpdateProductUseCase.js"
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type UpdateProductControllerInputDTO = {
    name?: string;
    unit_price_in_reais?: number;
    active?: boolean;
}

export class UpdateProductController implements IController {

    constructor(
        private updateProductUseCase: UpdateProductUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<UpdateProductControllerInputDTO, { product_id: string }>): Promise<IHttpResponse> => {

        const { name, unit_price_in_reais, active } = req.body!;

        await this.updateProductUseCase.execute({
            product_id: req.params!.product_id,
            store_id: req.user.store_id,
            user_id: req.user.id,
            name,
            unit_price_in_reais,
            active
        });

        return {
            statusCode: 200,
            body: { message: "Produto atualizado com sucesso" }
        };
    }
}
