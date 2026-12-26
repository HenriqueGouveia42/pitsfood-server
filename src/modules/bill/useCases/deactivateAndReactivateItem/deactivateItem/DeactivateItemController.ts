import { DeactivateItemUseCase } from "./DeactivateItemUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class DeactivateItemController implements IController {
    constructor(
        private deactivateItemUseCase: DeactivateItemUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<unknown, { bill_id: string; bill_item_id: string }>): Promise<IHttpResponse> => {

        const { bill_id, bill_item_id } = req.params;

        const store_id = req.user.store_id
        const user_id = req.user.id

        await this.deactivateItemUseCase.execute({
            bill_id,
            bill_item_id,
            store_id,
            user_id
        })

        return {
            statusCode: 200,
            body: {
                message: "Item removido com sucesso"
            }
        }

    } 
}