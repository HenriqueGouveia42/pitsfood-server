import type { GetAllProductsUseCase, IGetAllProductsResponse } from "./GetAllProductsUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class GetAllProductsController implements IController {

    constructor(
        private getAllProductsUseCase: GetAllProductsUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {

        const products: IGetAllProductsResponse[] = await this.getAllProductsUseCase.execute({
            store_id: req.user.store_id,
            user_role: req.user.role
        });

        return {
            statusCode: 200,
            body: products
        };
    }
}
