import type { MakeSaleUseCase } from "./MakeSaleUseCase.js";
import type { PaymentMethod } from "../../entities/sale.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

type PaymentDTO = {
    amount: number;
    method: PaymentMethod;
};

// Formato já validado pelo makeSaleSchema: listas não enviadas chegam vazias
export type MakeSaleControllerInputDTO = {
    bill_physical_codes: string[];
    products_gtin_codes: string[];
    payments: PaymentDTO[];
}

export class MakeSaleController implements IController {

    constructor(
        private makeSaleUseCase: MakeSaleUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<MakeSaleControllerInputDTO>): Promise<IHttpResponse> => {

        const { bill_physical_codes, products_gtin_codes, payments } = req.body;

        const user_id: string = req.user.id;
        const store_id: string = req.user.store_id;

        const sale = await this.makeSaleUseCase.execute({ 
            store_id, 
            user_id, 
            bill_physical_codes, 
            products_gtin_codes, 
            payments 
        });

        const totalVenda = sale.total.toNumber();
        const totalPago = sale.amountPaid.toNumber();
        
        const troco = Number((totalPago - totalVenda).toFixed(2));

        const saleResponse = {
            sale_id: sale.id,
            status: sale.status,
            total_amount: totalVenda,
            amount_paid: totalPago,
            change_due: troco > 0 ? troco : 0, //Se pagou a mais, manda o troco. Se pagou exato, manda 0.
            created_at: sale.createdAt
        };

        return {
            statusCode: 201,
            body: {
                message: "Venda concluída com sucesso.",
                sale: saleResponse
            }
        };
    }
}