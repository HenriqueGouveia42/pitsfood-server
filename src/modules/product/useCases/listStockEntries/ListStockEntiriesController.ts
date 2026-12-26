import type { ListStockEntriesUseCase } from "./ListStockEntriesUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

const ITEMS_PER_PAGE: number = 15;

// 'page' já chega como número, com padrão 1, pelo ListStockEntriesSchema
export type ListStockEntriesControllerInputDTO = {
    page: number;
    product_id?: string;
}

export class ListStockEntriesController implements IController {

    constructor(
        private listStockEntriesUseCase: ListStockEntriesUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<unknown, unknown, ListStockEntriesControllerInputDTO>): Promise<IHttpResponse> => {

        const { page, product_id } = req.query!;

        const result = await this.listStockEntriesUseCase.execute({
            store_id: req.user.store_id,
            user_role: req.user.role,
            page,
            items_per_page: ITEMS_PER_PAGE,
            product_id
        });

        return {
            statusCode: 200,
            body: result
        };
    }
}
