import type { CreateProductUseCase } from "./CreateProductUseCase.js"
import { Decimal } from "decimal.js"
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

// Formato já validado e com os valores padrão aplicados pelo CreateProductSchema
export type CreateProductControllerInputDTO = {
    name: string;
    unit_price_in_reais: number;
    gtin_code?: string | null;
    is_internal: boolean;
    active: boolean;
    requires_preparation: boolean;
    track_stock: boolean;
    stock_quantity: number;
}

export class CreateProductController implements IController {

    constructor(
        private createProductUseCase: CreateProductUseCase
    ) {}

    handle = async (req: IAuthenticatedHttpRequest<CreateProductControllerInputDTO>): Promise<IHttpResponse> => {

        const { name, unit_price_in_reais, gtin_code, is_internal, active, requires_preparation, track_stock, stock_quantity } = req.body!;

        await this.createProductUseCase.execute({
            name,
            unit_price_in_reais: new Decimal(unit_price_in_reais),
            gtin_code: gtin_code ?? null,
            is_internal,
            active,
            store_id: req.user.store_id,
            track_stock,
            stock_quantity,
            user_id: req.user.id,
            requires_preparation
        });

        return {
            statusCode: 201,
            body: { message: "Produto Criado com sucesso!" }
        };
    }
}
