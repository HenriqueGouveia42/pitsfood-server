import type { FetchSalesSummaryByPeriodUseCase } from "./FetchSalesSummaryByPeriodUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

// As datas já chegam convertidas para Date pelo getSalesSummarySchema
export type FetchSalesSummaryByPeriodControllerInputDTO = {
    startDate: Date;
    endDate: Date;
}

export class FetchSalesSummaryByPeriodController implements IController {

    constructor(
        private fetchSalesSummaryByPeriodUseCase: FetchSalesSummaryByPeriodUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<unknown, unknown, FetchSalesSummaryByPeriodControllerInputDTO>): Promise<IHttpResponse> => {

        const { startDate, endDate } = req.query;
        const store_id: string = req.user.store_id;

        const result = await this.fetchSalesSummaryByPeriodUseCase.execute({
            startDate,
            endDate,
            store_id
        });

        if (result.status === "completed") {
            return {
                statusCode: 200,
                body: result.data
            };
        }

        if (result.status === "failed") {
            return {
                statusCode: 422,
                body: {
                    message: result.message || "Erro ao processar relatório. Tente novamente.",
                    status: "failed"
                }
            };
        }

        // Em processamento: o client repete a chamada até receber 200 ou 422
        return {
            statusCode: 202,
            body: {
                message: "Relatório solicitado com sucesso. Processamento em segundo plano.",
                jobId: result.jobId,
                status: "processing"
            }
        };
    }
}
