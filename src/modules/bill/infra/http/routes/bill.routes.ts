import { UserRole } from "../../../../user/entities/user.js";
import { SecureRouteBuilder } from "../../../../../shared/infra/http/routes/SecureRouteBuilder.js";

import { batchAddItemsController } from "../../../useCases/batchAddProducts/index.js";
import { getOpenBillByGtinCodeController } from "../../../useCases/getOpenBillByGtinCode/index.js"
import { findAllOpenBillsController } from "../../../useCases/findAllOpenBills/index.js"
import { billCodeExistsController } from "../../../useCases/checkIfBillCodeExists/index.js";
import { getPhysicalBIllCodesController } from "../../../useCases/getPhysicalBilllCodes/index.js";

import { batchAddItemsSchema } from "../zodSchemas/batchAddItemsSchema.js";
import { billCodeExistsSchema } from "../zodSchemas/BillCodeExistsSchema.js";
import { GetOpenBillByGtinCodeSchema } from "../zodSchemas/GetOpenBillByGtinCodeSchema.js"
import { sseController } from "../../../useCases/listenBillEvents/SSEController.js";
import { deactivateItemController } from "../../../useCases/deactivateAndReactivateItem/deactivateItem/index.js";
import { reactivateItemController } from "../../../useCases/deactivateAndReactivateItem/reactivateItem/index.js";
import { findAllOpenBillsSchema } from "../zodSchemas/FindAllOpenBillsSchema.js";
import { getPhysicalBillCodesSchema } from "../zodSchemas/GetPhysicalBillCodesSchema.js";
import { billItemParamsSchema } from "../zodSchemas/BillItemParamsSchema.js";

const billRouteBuilder = new SecureRouteBuilder();

billRouteBuilder.build({
    method: 'get',
    path: '/physical-bills-codes',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: getPhysicalBillCodesSchema,
    handler: getPhysicalBIllCodesController
});

billRouteBuilder.build({
    method: 'post',
    path: '/batch-add',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.VENDEDOR, UserRole.GESTOR],
    schema: batchAddItemsSchema,
    handler: batchAddItemsController
});

billRouteBuilder.build({
    method: 'get',
    path: '/bill-code-exists/:bill_code_gtin',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.VENDEDOR, UserRole.GESTOR],
    schema: billCodeExistsSchema,
    handler: billCodeExistsController
});

billRouteBuilder.build({
    method: 'get',
    path: '/get-open-bill-by-gtin-code/:bill_code_gtin',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.VENDEDOR, UserRole.GESTOR],
    schema: GetOpenBillByGtinCodeSchema,
    handler: getOpenBillByGtinCodeController
});

billRouteBuilder.build({
    method: 'get',
    path: '/get-all-open-bills',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.VENDEDOR, UserRole.GESTOR],
    schema: findAllOpenBillsSchema,
    handler: findAllOpenBillsController
});

billRouteBuilder.build({
    method: 'get',
    path:'/events/bills',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.GESTOR, UserRole.VENDEDOR],
    // Sem schema: o deviceId da query é validado pelo gate de dispositivo
    // Sem adapter: SSE, ver SSEController, lá está documentada a razão
    handler: (request, response) => sseController.handle(request, response)
})

billRouteBuilder.build({
    method: 'delete',
    path:'/:bill_id/items/:bill_item_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.GESTOR, UserRole.VENDEDOR],
    schema: billItemParamsSchema,
    handler: deactivateItemController
})

billRouteBuilder.build({
    method:'patch',
    path:'/:bill_id/items/:bill_item_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.CAIXA, UserRole.GESTOR, UserRole.VENDEDOR],
    schema: billItemParamsSchema,
    handler: reactivateItemController
})

export const billRoutes = billRouteBuilder.getRouter();