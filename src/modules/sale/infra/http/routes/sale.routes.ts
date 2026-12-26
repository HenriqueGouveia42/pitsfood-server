import { UserRole } from "../../../../user/entities/user.js";
import { SecureRouteBuilder } from "../../../../../shared/infra/http/routes/SecureRouteBuilder.js";

import { makeSaleController } from "../../../useCases/makeSaleUseCase.ts/index.js";
import { fetchSalesSummaryByPeriodController } from "../../../useCases/FetchSalesSummaryByPeriodUseCase/index.js";
import { getPaginatedSalesController } from "../../../useCases/GetPaginatedSalesUseCase/index.js";

import { makeSaleSchema } from "../zodSchemas/MakeSaleSchema.js";
import { getSalesSummarySchema } from "../zodSchemas/GetSalesSummaryByPeriodSchema.js";
import { getPaginatedSalesSchema } from "../zodSchemas/GetPaginatedSalesSchema.js";

const saleRouteBuilder = new SecureRouteBuilder();


saleRouteBuilder.build({
    method: 'get',
    path: '/summary',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: getSalesSummarySchema,
    handler: fetchSalesSummaryByPeriodController
});

saleRouteBuilder.build({
    method: 'post',
    path: '/make-sale',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION', 
    roles: [UserRole.GESTOR, UserRole.CAIXA],
    schema: makeSaleSchema,
    handler: makeSaleController
});

saleRouteBuilder.build({
    method: 'get',
    path: '/sales-history',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.GESTOR],
    schema: getPaginatedSalesSchema,
    handler: getPaginatedSalesController
})

export const saleRoutes = saleRouteBuilder.getRouter();