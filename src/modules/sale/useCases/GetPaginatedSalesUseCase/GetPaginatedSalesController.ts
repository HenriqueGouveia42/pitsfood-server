import { GetPaginatedSalesUsecase } from "./GetPaginatedSalesUsecase.js";
import type { GetPaginatedSalesUsecaseOutputDTO } from "./GetPaginatedSalesUsecase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type GetPaginatedSalesControllerInputDTO = {
    page: number;
    limit: number;
}

export class GetPaginatedSalesController implements IController {
    constructor(
        private getPaginatedSalesUsecase: GetPaginatedSalesUsecase
    ){}

    handle = async (req: 
        IAuthenticatedHttpRequest<
            unknown, // Preenche os dois primeiros argumentos como 'unknow' para chegar ao terceiro
            unknown,
            GetPaginatedSalesControllerInputDTO
        >): Promise<IHttpResponse> => {

        const store_id: string = req.user.store_id;
        const { page, limit } = req.query

        const response: GetPaginatedSalesUsecaseOutputDTO = await this.getPaginatedSalesUsecase.execute({
            store_id,
            page,
            limit
        });

        return {
            statusCode: 200,
            body: response
        }

    }
}