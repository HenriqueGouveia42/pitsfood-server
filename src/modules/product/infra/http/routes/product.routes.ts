import { UserRole } from "../../../../user/entities/user.js";
import { SecureRouteBuilder } from "../../../../../shared/infra/http/routes/SecureRouteBuilder.js";
import multer from "multer";
import { uploadConfig } from "../../../../../config/uploads.js";
import { ensureFileUploadedMiddleware } from "../../../../../shared/infra/http/middlewares/ensureFileUploadedMiddleware.js";

import { createProductController } from "../../../useCases/createProduct/index.js";
import { getAllProductsController } from "../../../useCases/getAllProducts/index.js";
import { updateProductController } from "../../../useCases/updateProduct/index.js";
import { makeStockEntryController } from "../../../useCases/makeStockEntry/index.js";
import { listStockEntriesController } from "../../../useCases/listStockEntries/index.js";

import { CreateProductSchema } from "../zodSchemas/CreateProductSchema.js";
import { ListStockEntriesSchema } from "../zodSchemas/ListStockEntriesSchema.js";
import { getAllProductsSchema } from "../zodSchemas/GetAllProductsSchema.js";
import { updateProductSchema } from "../zodSchemas/UpdateProductSchema.js";
import { makeStockEntrySchema } from "../zodSchemas/MakeStockEntrySchema.js";
import { updateProductIconSchema } from "../zodSchemas/UpdateProductIconSchema.js";
import { updateProductIconController } from "../../../useCases/updateProductIcon/index.js";

const productRouteBuilder = new SecureRouteBuilder();

const upload = multer(uploadConfig);


productRouteBuilder.build({
    method: 'post',
    path: '/create-product',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: CreateProductSchema,
    handler: createProductController
});

productRouteBuilder.build({
    method: 'get',
    path: '/get-all-products',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: 'PUBLIC',
    schema: getAllProductsSchema,
    handler: getAllProductsController
});

productRouteBuilder.build({
    method: 'patch',
    path: '/update-product/:product_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateProductSchema,
    handler: updateProductController
});

productRouteBuilder.build({
    method: 'post',
    path: '/make-entry-stock/:product_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: makeStockEntrySchema,
    handler: makeStockEntryController
});

productRouteBuilder.build({
    method: 'get',
    path: '/stock-entries/history',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: ListStockEntriesSchema,
    handler: listStockEntriesController
});

productRouteBuilder.build({
    method: 'patch',
    path: '/icon/:product_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateProductIconSchema,
    middlewares: [upload.single("icon"), ensureFileUploadedMiddleware], // A ordem importa: o multer preenche req.file
    handler: updateProductIconController
})

export const productRoutes = productRouteBuilder.getRouter();