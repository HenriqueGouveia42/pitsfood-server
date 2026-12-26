import type { ReactivateItemUseCase } from "./ReactivateItemUsecase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class ReactivateItemController implements IController {
    constructor(
        private reactivateItemUseCase: ReactivateItemUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<unknown, { bill_id: string; bill_item_id: string }>): Promise<IHttpResponse> => {

        const { bill_id, bill_item_id } = req.params;

        const store_id = req.user.store_id
        const user_id = req.user.id

        await this.reactivateItemUseCase.execute({
            bill_id,
            bill_item_id,
            store_id,
            user_id
        })

        return {
            statusCode: 200,
            body: {
                message: "Item retornado para a comanda com sucesso"
            }
        }

    }
}