import type { MakeStockEntryUseCase } from "./MakeStockEntryUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type MakeStockEntryControllerInputDTO = {
    entry_stock_quantity: number;
    unit_cost: string;
}

export class MakeStockEntryController implements IController {

    constructor(
        private makeStockEntryUseCase: MakeStockEntryUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<MakeStockEntryControllerInputDTO, { product_id: string }>): Promise<IHttpResponse> => {

        const { entry_stock_quantity, unit_cost } = req.body!;

        const { user_name } = await this.makeStockEntryUseCase.execute({
            user_id: req.user.id,
            store_id: req.user.store_id,
            product_id: req.params!.product_id,
            entry_stock_quantity,
            unit_cost
        });

        return {
            statusCode: 200,
            body: { message: `${user_name} deu entrada no estoque com sucesso!` }
        };
    }
}
