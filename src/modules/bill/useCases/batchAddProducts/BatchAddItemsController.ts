import { BatchAddItemsUseCase } from "./BatchAddItemsUseCase.js"
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

type product_gtin_quantity = {
    product_gtin: string,
    quantity: number
}

type RequestDTO = {
    bill_code_gtin: string,
    products_gtins_quantities: product_gtin_quantity[]
}

export class BatchAddItemsController implements IController  {
    
    constructor(
        private batchAddItemsUseCase: BatchAddItemsUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {

        const user_id = req.user.id;
        const store_id = req.user.store_id;
        
        const { bill_code_gtin, products_gtins_quantities }: RequestDTO = req.body;

        await this.batchAddItemsUseCase.execute({
          bill_code_gtin,
          user_id,
          store_id,
          products_gtins_quantities
        })

        return {
            statusCode: 200,
            body: {message: "Itens adicionados com sucesso"}
        }

    }
}