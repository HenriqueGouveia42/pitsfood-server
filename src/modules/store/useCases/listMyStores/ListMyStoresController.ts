import type { ListMyStoresUseCase, UseCaseResponseDTO } from "./ListMyStoresUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class ListMyStoresController implements IController {
    constructor(
        private listMyStoresUseCase: ListMyStoresUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {

        const user_id: string = req.user.id;
        const is_paying_user: boolean = req.user.is_paying_user;

        const stores_data: UseCaseResponseDTO = await this.listMyStoresUseCase.execute({ user_id, is_paying_user });

        return {
            statusCode: 200,
            body: stores_data
        }
    }
}
