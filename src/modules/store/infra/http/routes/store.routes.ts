import { UserRole } from "../../../../user/entities/user.js";
import { SecureRouteBuilder } from "../../../../../shared/infra/http/routes/SecureRouteBuilder.js";

import { createStoreController } from "../../../useCases/createStore/index.js";
import { getStoreDataController } from "../../../useCases/getStoreData/index.js";
import { listMyStoresController } from "../../../useCases/listMyStores/index.js";
import { loginIntoStoreController } from "../../../useCases/loginIntoStore/index.js";
import { generateFirstSubscriptionPixController } from "../../../useCases/subscriptions/generateFirstSubscriptionPix/index.js";
import { handleAbacateWebhookController } from "../../../useCases/subscriptions/handleAbacateWebhook/index.js";
import { checkPaymentStatusController } from "../../../useCases/subscriptions/checkPaymentStatus/index.js";
import { getSubscriptionDataController } from "../../../useCases/getPlanAndPlanStatus/index.js";
import { getPlansController } from "../../../useCases/getPlans/index.js";
import { updateStoreIconController } from "../../../useCases/updateStoreIcon/index.js";
import { updateStoreDataController } from "../../../useCases/updateStoreData/index.js";

import { createStoreSchema } from "../zodSchemas/CreateStoreSchema.js";
import { getSubscriptionDataSchema } from "../zodSchemas/GetSubscriptionDataSchema.js";
import { getStoreDataSchema } from "../zodSchemas/GetStoreDataSchema.js";
import { getPlansSchema } from "../zodSchemas/GetPlansSchema.js";
import { updateStoreNameSchema } from "../zodSchemas/UpdateStoreNameSchema.js";
import { checkPaymentStatusSchema } from "../zodSchemas/CheckPaymentStatusSchema.js";
import { simulateSubscriptionPaymentSchema } from "../zodSchemas/SimulateSubscriptionPaymentSchema.js";
import { listMyStoresSchema } from "../zodSchemas/ListMyStoresSchema.js";
import { renewSubscriptionSchema } from "../zodSchemas/RenewSubscriptionSchema.js";
import { generateFirstSubscriptionPixSchema } from "../zodSchemas/GenerateFirstSubscriptionPixSchema.js";
import { updateStoreIconSchema } from "../zodSchemas/UpdateStoreIconSchema.js";
import { loginIntoStoreSchema } from "../zodSchemas/LoginIntoStoreSchema.js";
import { handleAbacateWebhookSchema } from "../zodSchemas/HandleAbacateWebhookSchema.js";
// Uploads
import multer from "multer";
import { uploadConfig } from "../../../../../config/uploads.js"; 
import { ensureFileUploadedMiddleware } from "../../../../../shared/infra/http/middlewares/ensureFileUploadedMiddleware.js";
import { renewSubscriptionController } from "../../../useCases/subscriptions/renewSubscription/index.js";
import { simulateSubscriptionPaymentController } from "../../../useCases/subscriptions/simulateSubscriptionPayment/index.js";

const upload = multer(uploadConfig);
const storeRouteBuilder = new SecureRouteBuilder();


storeRouteBuilder.build({
    method: 'post',
    path: '/webhook/payment',
    security: 'REQUIRE_WEBHOOK_SECRET',
    roles: 'PUBLIC',
    schema: handleAbacateWebhookSchema,
    handler: handleAbacateWebhookController
});



storeRouteBuilder.build({
    method: 'post',
    path: '/create-store',
    security: 'REQUIRE_AUTH',
    roles: [UserRole.GESTOR],
    schema: createStoreSchema,
    handler: createStoreController
});

storeRouteBuilder.build({
    method: 'get',
    path: '/list-my-stores',
    security: 'REQUIRE_AUTH',
    roles: [UserRole.GESTOR],
    schema: listMyStoresSchema,
    handler: listMyStoresController
});

storeRouteBuilder.build({
    method: 'post',
    path: '/login-into-store',
    security: 'REQUIRE_AUTH_AUTHORIZED_DEVICE',
    roles: [UserRole.GESTOR],
    schema: loginIntoStoreSchema,
    handler: loginIntoStoreController
});

storeRouteBuilder.build({
    method: 'post',
    path: '/generate-first-subscription-pix',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: generateFirstSubscriptionPixSchema,
    handler: generateFirstSubscriptionPixController
});

storeRouteBuilder.build({
    method: 'post',
    path:'/simulate-subscription-payment',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: simulateSubscriptionPaymentSchema,
    handler: simulateSubscriptionPaymentController
})

storeRouteBuilder.build({
    method: 'get',
    path: '/check-payment-status/:invoice_id',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: checkPaymentStatusSchema,
    handler: checkPaymentStatusController
});

storeRouteBuilder.build({
    method: 'get',
    path: '/subscription-data',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: getSubscriptionDataSchema,
    handler: getSubscriptionDataController
});

storeRouteBuilder.build({
    method: 'get',
    path: '/plans',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: getPlansSchema,
    handler: getPlansController
});

storeRouteBuilder.build({
    method: 'post',
    path: '/renew-subscription',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: renewSubscriptionSchema,
    handler: renewSubscriptionController
});

storeRouteBuilder.build({
    method: 'get',
    path: '/get-store-data',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: 'PUBLIC',
    schema: getStoreDataSchema,
    handler: getStoreDataController
});

storeRouteBuilder.build({
    method: 'patch',
    path: '/icon',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateStoreIconSchema,
    middlewares: [upload.single("icon"), ensureFileUploadedMiddleware], // A ordem importa: o multer preenche req.file
    handler: updateStoreIconController
});

storeRouteBuilder.build({
    method: 'patch',
    path: '/name',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateStoreNameSchema,
    handler: updateStoreDataController
});


export const storeRoutes = storeRouteBuilder.getRouter();