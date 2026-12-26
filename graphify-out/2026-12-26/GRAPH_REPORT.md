# Graph Report - pitsfood-server  (2026-12-25)

## Corpus Check
- 315 files · ~55,442 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .toml 1, .prisma 1)

## Summary
- 1840 nodes · 4832 edges · 101 communities (85 shown, 16 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 237 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Orquestração de casos de uso
- Contratos, cache e AppError
- Dependências de desenvolvimento
- Realizar venda
- Entidade e repositório User
- Entidade e repositório Bill
- Controllers agnósticos
- Planos e ativação de loja
- Rotas e schemas de usuário
- Repositórios e autorização de dispositivo
- Docker Compose
- Fatura de assinatura
- Comanda física
- Unit of Work
- Entidade StagedUser
- Entidade Product
- Entidade Sale
- Dependências de produção
- Rotas de produto e upload
- Entradas de estoque
- Segurança de rotas
- PIX e renovação de assinatura
- Rotas e códigos de comanda
- Eventos de comanda e fechamento
- Cadastro provisório
- Entidade Store
- Provider AbacatePay
- Webhook de pagamento
- Erros de domínio
- Token de redefinição de senha
- Grupo IBillRepository
- Grupo LoginUseCase.ts
- Grupo confirmDevice/index.ts
- Grupo compilerOptions
- Grupo RegisterStagedUserUseCase.ts
- Grupo CheckVerificationCodeStageUserUseCase.ts
- Grupo getUsersData/index.ts
- Grupo FindAllOpenBillsUseCase.ts
- Grupo IQueueProvider
- Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts
- Grupo express
- Grupo FetchSalesSummaryByPeriodUseCase.ts
- Grupo SendVerificationCodeToEmailAgain/index.ts
- Grupo subscriptionInvoice.spec.ts
- Grupo GetAllProductsUseCase.ts
- Grupo login/index.ts
- Grupo scripts
- Grupo forgotPasswordVerifyResetPasswordToken/index.ts
- Grupo ITokenProvider
- Grupo PrismaStoreRepository
- Grupo updateStoreIcon/index.ts
- Grupo routes/index.ts
- Grupo user.repository.prisma.ts
- Grupo PrismaProductRepository
- Grupo UpdateProductIconUseCase.ts
- Grupo staged_user.repository.prisma.ts
- Grupo CheckPaymentStatusUseCase.ts
- Grupo handleAbacateWebhook/index.ts
- Grupo RedisCacheProvider
- Grupo ProcessSalesSummaryJob.ts
- Grupo ListStockEntriesUseCase.ts
- Grupo GetPaginatedSalesUseCase/index.ts
- Grupo checkIfBillCodeExists/index.ts
- Grupo getPhysicalBilllCodes/index.ts
- Grupo updateProduct/index.ts
- Grupo store.routes.ts
- Grupo loginIntoStore/index.ts
- Grupo .execute()
- Grupo affiliate.repository.prisma.ts
- Grupo getOpenBillByGtinCode/index.ts
- Grupo getPlanAndPlanStatus/index.ts
- Grupo getStoreData/index.ts
- Grupo setPermanentPassword/index.ts
- Grupo updateUserPassword/index.ts
- Grupo UserRole
- Grupo listMyStores/index.ts
- Grupo getPendingDevices/index.ts
- Grupo forgotPasswordSendEmail/index.ts
- Grupo registerEmployee/index.ts
- Grupo udateUserStatus/index.ts
- Grupo updateUserName/index.ts
- Grupo prisma.js
- Grupo InMemoryUserRepository
- Grupo sale.routes.ts
- Grupo InMemoryStoreRepository
- Grupo updateStoreData/index.ts
- Grupo product.repository.prisma.ts
- Grupo getPlans/index.ts
- Grupo processOverdueSubscriptions/index.ts
- Grupo makeStockEntry/index.ts
- Grupo MakeStockEntryController.ts
- Grupo ISaleRepository
- Grupo generateFirstSubscriptionPix/index.ts
- Conceitos de domínio (Docs.txt)
- Grupo user.spec.ts
- Grupo BillStatus
- Grupo payment.config.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 178 edges
2. `User` - 84 edges
3. `Store` - 79 edges
4. `IUserRepository` - 75 edges
5. `IStoreRepository` - 67 edges
6. `ICacheProvider` - 67 edges
7. `express` - 61 edges
8. `IController` - 55 edges
9. `Product` - 54 edges
10. `DomainError` - 53 edges

## Surprising Connections (you probably didn't know these)
- `IGetAllProductsRequest` --references--> `UserRole`  [EXTRACTED]
  src/modules/product/useCases/getAllProducts/GetAllProductsUseCase.ts → src/modules/user/entities/user.ts
- `RequestDTO` --references--> `UserRole`  [EXTRACTED]
  src/modules/product/useCases/listStockEntries/ListStockEntriesUseCase.ts → src/modules/user/entities/user.ts
- `GeneratePixBodyRequest` --references--> `SubscriptionPlan`  [EXTRACTED]
  src/modules/store/useCases/subscriptions/generateFirstSubscriptionPix/GenerateFirstSubscriptionPixController.ts → src/modules/store/entities/store.enums.ts
- `IRequest` --references--> `SubscriptionPlan`  [EXTRACTED]
  src/modules/store/useCases/subscriptions/generateFirstSubscriptionPix/GenerateFirstSubscriptionPixUseCase.ts → src/modules/store/entities/store.enums.ts
- `PlanConfig` --references--> `UserRole`  [EXTRACTED]
  src/config/plans.config.ts → src/modules/user/entities/user.ts

## Import Cycles
- None detected.

## Communities (101 total, 16 thin omitted)

### Community 0 - "Orquestração de casos de uso"
Cohesion: 0.06
Nodes (9): IProductRepository, cacheProvider, storeRepository, updateUserDataController, updateUserDataUseCase, userRepository, UpdateUserDataController, UpdateUserDataUseCase (+1 more)

### Community 1 - "Contratos, cache e AppError"
Cohesion: 0.14
Nodes (19): RequestDTO, ResponseDTO, IRequest, MakeStockEntryUseCaseRequestDTO, UpdateProductUseCaseRequest, StoreProps, IGetStoreDataUseCaseRequest, LoginIntoStoreResult (+11 more)

### Community 2 - "Dependências de desenvolvimento"
Cohesion: 0.06
Nodes (43): author, description, devDependencies, concurrently@^10.0.3, dotenv-cli@^11.0.0, prisma@^6.19.2, tsup@^8.5.1, tsx@^4.22.5 (+35 more)

### Community 3 - "Realizar venda"
Cohesion: 0.07
Nodes (25): PaymentMethod, CARTAO_CREDITO, CARTAO_DEBITO, ESPECIE, PIX, SalePaymentProp, SaleProductProp, SaleProp (+17 more)

### Community 5 - "Entidade e repositório Bill"
Cohesion: 0.08
Nodes (6): Bill, BillProps, PrismaBillRepository, RequestDTO, BillItemDTO, GetOpenBillResponseDTO

### Community 6 - "Controllers agnósticos"
Cohesion: 0.14
Nodes (19): ApproveDeviceByManagerController, ApproveDeviceByManagerControllerInputDTO, ApproveDeviceByManagerUseCase, UnauthorizeDeviceController, UnauthorizeDeviceUseCase, ForgotPasswordSendEmailControllerInputDTO, ForgotPasswordVerifyResetPasswordTokenControllerInputDTO, IsLoggedInControllerOutputDTO (+11 more)

### Community 7 - "Planos e ativação de loja"
Cohesion: 0.13
Nodes (21): bcryptjs, PLAN_LIMITS, PlanConfig, SubscriptionPlan, EMPREENDEDOR, EXTENDED, NONE, PREMIUM (+13 more)

### Community 8 - "Rotas e schemas de usuário"
Cohesion: 0.10
Nodes (19): zod@^4.3.5, zod, userRouteBuilder, approveDeviceByManagerSchema, confirmDeviceSchema, forgotPasswordSendEmailSchema, forgotPasswordVerifyResetTokenSchema, getUsersDataSchema (+11 more)

### Community 9 - "Repositórios e autorização de dispositivo"
Cohesion: 0.12
Nodes (12): CreateProductUseCase, IStoreRepository, ProcessOverdueSubscriptionsUseCase, IUserRepository, AuthorizeDeviceService, approveDeviceByManagerUsecase, authorizeDeviceService, cacheProvider (+4 more)

### Community 10 - "Docker Compose"
Cohesion: 0.07
Nodes (30): build, command, depends_on, environment, restart, context, dockerfile, redis (+22 more)

### Community 12 - "Comanda física"
Cohesion: 0.10
Nodes (3): PhysicalBill, PrismaPhysicalBillRepository, IPhysicalBillRepository

### Community 13 - "Unit of Work"
Cohesion: 0.10
Nodes (12): MAX_QUANTITY_STORES_PER_PAYING_USER, AddStockEntryService, AddStockRepos, IAddStockEntryRequest, BuildStoreProps, CreateStoreController, createStoreAndIncrementNumberOfCreatedStores, CreateStoreUseCase (+4 more)

### Community 16 - "Entidade Sale"
Cohesion: 0.10
Nodes (3): Sale, PrismaSaleRepository, ICloseSaleRequest

### Community 17 - "Dependências de produção"
Cohesion: 0.08
Nodes (26): dependencies, @aws-sdk/client-s3@^3.988.0, axios@^1.13.4, bcryptjs@^3.0.3, decimal.js@^10.6.0, dotenv@^17.2.3, express@^5.2.1, express-rate-limit@^8.5.2 (+18 more)

### Community 18 - "Rotas de produto e upload"
Cohesion: 0.10
Nodes (20): multer@^2.0.2, multer, uploadConfig, productRouteBuilder, upload, CreateProductSchema, ListStockEntriesSchema, createProductController (+12 more)

### Community 19 - "Entradas de estoque"
Cohesion: 0.11
Nodes (5): decimal.js, StockEntry, StockEntryProps, PrismaStockEntryRepository, IStockEntryRepository

### Community 20 - "Segurança de rotas"
Cohesion: 0.11
Nodes (17): authorizeRoles(), authRateLimiter, publicRateLimiter, tenantRateLimiter, validateSchema(), RouteConfig, SecureRouteBuilder, authMiddleware (+9 more)

### Community 21 - "PIX e renovação de assinatura"
Cohesion: 0.14
Nodes (12): BuildSubscriptionInvoiceProps, SubscriptionCalculator, ISubscriptionInvoiceRepository, GenerateFirstSubscriptionPixController, GeneratePixBodyRequest, GenerateSubscriptionPixUseCaseDTOResponse, GenerateFirstSubscriptionPixUseCase, IGenerateFirstSubscriptionPixUseCaseResponse (+4 more)

### Community 22 - "Rotas e códigos de comanda"
Cohesion: 0.12
Nodes (17): SSE_HEARTBEAT_INTERVAL_IN_MS, PhysicalBillProps, calculateCheckLetter(), generateValid4DigitsPhysicalCodes(), PHYSICAL_BILL_CODE_LENGHT, VALID_LETTERS, billRouteBuilder, batchAddItemsSchema (+9 more)

### Community 23 - "Eventos de comanda e fechamento"
Cohesion: 0.12
Nodes (16): BillItemProps, BuildBillProps, AdditionRepos, IBatchAddItemsRequest, product_gtin_quantity, DeactivateItemController, DeactivateItemUseCase, inputDTO (+8 more)

### Community 24 - "Cadastro provisório"
Cohesion: 0.10
Nodes (14): stagedUserRouteBuilder, stagedUserRoutes, checkVerificationCodeStageUserController, bcryptjsHashedStringProvider, dnsEmailValidator, prismaStagedUserRepository, prismaUserRepository, registerStagedUserController (+6 more)

### Community 26 - "Provider AbacatePay"
Cohesion: 0.14
Nodes (11): paymentProvider, simulateSubscriptionPaymentController, simulateSubscriptionPaymentUseCase, subscriptionInvoiceRepository, SimulateSubscriptionPaymentController, IRequest, SimulateSubscriptionPaymentUseCase, AbacatePayProvider (+3 more)

### Community 27 - "Webhook de pagamento"
Cohesion: 0.12
Nodes (8): CreateProductController, SubscriptionPlanAndStatus, HandleAbacateWebhookController, HandleAbacateWebhookUseCase, IWebhookRequest, AppError, ensureStoreSelectedMiddleware(), makeEnsureDeviceIsAuthorizedMiddleware()

### Community 28 - "Erros de domínio"
Cohesion: 0.12
Nodes (5): BuildPasswordResetTokenProps, MAX_FAILED_ATTEMPTS, PasswordResetTokenProps, TEN_MINUTES_IN_MS, DomainError

### Community 29 - "Token de redefinição de senha"
Cohesion: 0.13
Nodes (3): PasswordResetToken, PrismaResetPassword, IUpdateForgottenPassword

### Community 30 - "Grupo IBillRepository"
Cohesion: 0.14
Nodes (9): IBillRepository, billRepository, reactivateItemController, reactivateItemUseCase, storeRepository, userRepository, ReactivateItemController, inputDTO (+1 more)

### Community 31 - "Grupo LoginUseCase.ts"
Cohesion: 0.16
Nodes (12): AuthorizedDeviceProps, IDeviceAuthorizationChallengeService, GetPendingDevicesUseCaseOutputDTO, GetUsersDataUseCaseOutputDTO, LoginController, LoginControllerInputDTO, DeviceAuthorizationData, ILoginUseCase (+4 more)

### Community 32 - "Grupo confirmDevice/index.ts"
Cohesion: 0.12
Nodes (13): ConfirmDeviceController, ConfirmDeviceControllerInputDTO, ConfirmDeviceUseCase, authorizeDeviceService, cacheProvider, confirmDeviceController, confirmDeviceUseCase, IConfirmDeviceController (+5 more)

### Community 33 - "Grupo compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, declaration, declarationMap, exactOptionalPropertyTypes, isolatedModules, jsx, module, moduleDetection (+12 more)

### Community 34 - "Grupo RegisterStagedUserUseCase.ts"
Cohesion: 0.20
Nodes (9): SYSTEM_NAME, SYSTEM_NAME_DIMINUTIVE, SendVerificationCodeToEmailUseCaseRequest, InputDTO, OutputDTO, ResendMailProvider, IMailProvider, ISendMailDTO (+1 more)

### Community 35 - "Grupo CheckVerificationCodeStageUserUseCase.ts"
Cohesion: 0.16
Nodes (9): deleteStagedUserAndCreateUserRepos, DeleteStagedUserAndCreateUserService, CheckVerificationCodeStageUserController, CheckVerificationCodeStagedUserRequestUseCase, CheckVerificationCodeStageUserUseCase, checkVerificationCodeStageUserUseCase, deleteStagedUserAndCreateUserService, prismaStagedUserRep (+1 more)

### Community 36 - "Grupo getUsersData/index.ts"
Cohesion: 0.12
Nodes (12): GetUsersDataController, IAuthenticatedHttpRequestInputDTO, GetUsersDataUseCase, getUsersDataController, getUsersDataUseCase, IGetUsersDataController, redisCacheProvider, userRepository (+4 more)

### Community 37 - "Grupo FindAllOpenBillsUseCase.ts"
Cohesion: 0.15
Nodes (11): billStates, ABERTA, CANCELADA, FECHADA, FindAllOpenBillsController, FindAllOpenBillsUseCase, OpenBillDTO, OpenBillItemDTO (+3 more)

### Community 38 - "Grupo IQueueProvider"
Cohesion: 0.16
Nodes (6): IRequest, IResponse, RequestSalesSummaryUseCase, BullMQQueueProvider, IQueueOptions, IQueueProvider

### Community 39 - "Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts"
Cohesion: 0.16
Nodes (6): IPasswordResetRepository, UpdateForgottenPasswordAndConsumeTokenService, ForgotPasswordVerifyResetPasswordTokenController, ForgotPasswordVerifyResetPasswordTokenUseCase, InputDTO, IHashedStringProvider

### Community 40 - "Grupo express"
Cohesion: 0.16
Nodes (11): express, BatchAddItemsController, product_gtin_quantity, RequestDTO, BatchAddItemsUseCase, batchAddItemsController, batchAddItemsUseCase, IBatchAddItemsController (+3 more)

### Community 41 - "Grupo FetchSalesSummaryByPeriodUseCase.ts"
Cohesion: 0.16
Nodes (11): PaymentBreakdownDTO, ProductBreakdownDTO, SalesReportDTO, FetchSalesSummaryByPeriodController, FetchSalesSummaryByPeriodUseCase, IFetchSalesSummaryByPeriodRequestDTO, IFetchSalesSummaryByPeriodResponseDTO, bullMqqProvider (+3 more)

### Community 42 - "Grupo SendVerificationCodeToEmailAgain/index.ts"
Cohesion: 0.17
Nodes (9): StagedUserNodeMailerSendEmail, IStagedUserSendEmail, prismaStagedUserRepository, prismaUserRepository, sendVerificationCodeToEmailAgainUseCase, stagedUserNodeMailerSendEmail, SendVerificationCodeToEmailAgainController, SendVerificationCodeToEmailAgainUseCase (+1 more)

### Community 43 - "Grupo subscriptionInvoice.spec.ts"
Cohesion: 0.12
Nodes (13): vitest@^4.1.4, vitest, baseBuildProps, baseStoreProps, InvoiceStatus, CANCELED, FAILED, PAID (+5 more)

### Community 44 - "Grupo GetAllProductsUseCase.ts"
Cohesion: 0.18
Nodes (8): GetAllProductsController, GetAllProductsUseCase, IGetAllProductsRequest, IGetAllProductsResponse, getAllActiveProductsUseCase, getAllProductsController, productRepository, redisCacheProvider

### Community 45 - "Grupo login/index.ts"
Cohesion: 0.14
Nodes (13): IWhiteListViaAuthTokenVersionService, WhiteListInputDTO, WhiteListOutputDTO, WhiteListViaAuthTokenVersionService, cacheProvider, deviceAuthorizationChallenge, hashedStringProvider, ILoginController (+5 more)

### Community 46 - "Grupo scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check-branch, db, dev, dev:api, dev:tunnel, dev:worker (+8 more)

### Community 47 - "Grupo forgotPasswordVerifyResetPasswordToken/index.ts"
Cohesion: 0.13
Nodes (11): cacheProvider, forgotPasswordVerifyResetPasswordTokenController, forgotPasswordVerifyResetPasswordTokenUseCase, hashedStringProvider, IForgotPasswordVerifyResetPasswordTokenController, resetPasswordRepository, unitOfWork, updateForgottenPasswordAndConsumeTokenService (+3 more)

### Community 48 - "Grupo ITokenProvider"
Cohesion: 0.20
Nodes (7): jsonwebtoken, JwtTokenProvider, ITokenProvider, makeAuthMiddleware(), IPreAuthPayload, makePreAuthMiddleware(), cacheProvider

### Community 50 - "Grupo updateStoreIcon/index.ts"
Cohesion: 0.15
Nodes (9): cacheProvider, storageProvider, storeRepository, updateStoreIconController, updateStoreIconUseCase, userRepository, UpdateStoreIconController, UpdateStoreIconUseCase (+1 more)

### Community 51 - "Grupo routes/index.ts"
Cohesion: 0.15
Nodes (12): cookie-parser@^1.4.7, cors@^2.8.5, cookie-parser, cors, billRoutes, productRoutes, storeRoutes, userRoutes (+4 more)

### Community 52 - "Grupo user.repository.prisma.ts"
Cohesion: 0.35
Nodes (6): @prisma/client, PrismaBillWithItems, PrismaSaleWithRelations, PrismaUsersWithDevices, adapter, prisma

### Community 54 - "Grupo UpdateProductIconUseCase.ts"
Cohesion: 0.21
Nodes (6): UpdateProductIconController, IRequest, UpdateProductIconUseCase, IRequest, MIME_TYPE_MAP, IStorageProvider

### Community 55 - "Grupo staged_user.repository.prisma.ts"
Cohesion: 0.22
Nodes (9): BuildStagedUserProps, StagedUserProps, IStagedUserRepository, formatCNPJ(), matchNumbers(), regexCNPJ, validCalc(), validCNPJ() (+1 more)

### Community 56 - "Grupo CheckPaymentStatusUseCase.ts"
Cohesion: 0.19
Nodes (7): CheckPaymentStatusController, CheckPaymentStatusResponse, CheckPaymentStatusUseCase, IRequest, checkPaymentStatusController, checkPaymentStatusUseCase, invoiceRepository

### Community 57 - "Grupo handleAbacateWebhook/index.ts"
Cohesion: 0.13
Nodes (12): createStoreController, createStoreUseCase, prismaUnitOfWork, storeRepository, userRepository, cacheProvider, handleAbacateWebhookController, handleAbacateWebhookUseCase (+4 more)

### Community 58 - "Grupo RedisCacheProvider"
Cohesion: 0.15
Nodes (9): cacheProvider, IUnauthorizeDeviceController, storeRepository, unauthorizeDeviceController, unauthorizeDeviceUseCase, userRepository, RedisCacheProvider, redisClient (+1 more)

### Community 59 - "Grupo ProcessSalesSummaryJob.ts"
Cohesion: 0.19
Nodes (9): bullmq@^5.76.5, ioredis@^5.10.1, bullmq, ioredis, cacheProvider, processSalesSummaryJob(), saleRepository, queueRedisConnection (+1 more)

### Community 60 - "Grupo ListStockEntriesUseCase.ts"
Cohesion: 0.21
Nodes (8): listStockEntriesController, listStockEntriesUseCase, stockEntriesRepository, ListStockEntriesController, EntryDataResponse, ListStockEntriesUseCase, RequestDTO, ResponseDTO

### Community 61 - "Grupo GetPaginatedSalesUseCase/index.ts"
Cohesion: 0.22
Nodes (7): GetPaginatedSalesController, GetPaginatedSalesUsecase, GetPaginatedSalesUsecaseInputDTO, GetPaginatedSalesUsecaseOutputDTO, getPaginatedSalesController, getPaginatedSalesUsecase, saleRepository

### Community 62 - "Grupo checkIfBillCodeExists/index.ts"
Cohesion: 0.21
Nodes (6): BillCode, BillCodeExistsController, BillCodeExistsUseCase, billCodeExistsController, billCodeExistsUseCase, billRep

### Community 63 - "Grupo getPhysicalBilllCodes/index.ts"
Cohesion: 0.18
Nodes (7): GetPhysicalBIllCodesController, GetPhysicalBIllCodesUseCase, getPhysicalBIllCodesController, getPhysicalBIllCodesUseCase, IGetPhysicalBIllCodesController, physicalBillRepository, redisProvider

### Community 64 - "Grupo updateProduct/index.ts"
Cohesion: 0.19
Nodes (9): productRepository, redisCacheProvider, storeRepository, updateProductController, updateProductUseCase, userRepository, IUpdatedProductController, UpdateProductController (+1 more)

### Community 65 - "Grupo store.routes.ts"
Cohesion: 0.18
Nodes (10): storeRouteBuilder, upload, createStoreSchema, invoiceRepository, paymentProvider, renewSubscriptionController, renewSubscriptionUseCase, storeRepository (+2 more)

### Community 66 - "Grupo loginIntoStore/index.ts"
Cohesion: 0.21
Nodes (8): cacheProvider, jwtProvider, loginIntoStoreController, loginIntoStoreUseCase, storeRepository, userRepository, LoginIntoStoreController, LoginIntoStoreUseCase

### Community 68 - "Grupo affiliate.repository.prisma.ts"
Cohesion: 0.27
Nodes (4): Affiliate, AffiliateProps, PrismaAffiliateRepository, IAffiliateRepository

### Community 69 - "Grupo getOpenBillByGtinCode/index.ts"
Cohesion: 0.23
Nodes (5): GetOpenBillByGtinCodeController, GetOpenBillByGtinCodeUseCase, billRepository, getOpenBillByGtinCodeController, getOpenBillByGtinCodeUseCase

### Community 70 - "Grupo getPlanAndPlanStatus/index.ts"
Cohesion: 0.23
Nodes (6): GetSubscriptionDataController, GetSubscriptionDataUseCase, useCaseResponseDTO, getSubscriptionDataController, getSubscriptionDataUseCase, storeRepository

### Community 71 - "Grupo getStoreData/index.ts"
Cohesion: 0.21
Nodes (8): GetStoreDataController, GetStoreDataUseCase, IGetStoreDataUseCaseResponse, cacheProvider, getStoreDataController, getStoreDataUseCase, storeRepository, userRepository

### Community 72 - "Grupo setPermanentPassword/index.ts"
Cohesion: 0.20
Nodes (8): ISetPermanentPasswordController, jwtTokenProvider, redisCacheProvider, setPermanentPasswordController, setPermanentPasswordUseCase, userRepository, SetPermanentPasswordController, SetPermanentPasswordUseCase

### Community 73 - "Grupo updateUserPassword/index.ts"
Cohesion: 0.21
Nodes (9): cacheProvider, IUpdateUserPasswordController, storeRepository, updateUserPasswordController, updateUserPasswordCUseCase, userRepository, UpdateUserPasswordController, UpdateUserPasswordControllerInputDTO (+1 more)

### Community 74 - "Grupo UserRole"
Cohesion: 0.18
Nodes (9): BuildSaleParams, UserRole, CAIXA, GESTOR, VENDEDOR, RegisterEmployeeControllerRequest, IPayLoad, Express (+1 more)

### Community 75 - "Grupo listMyStores/index.ts"
Cohesion: 0.22
Nodes (5): listMyStoresController, listMyStoresUseCase, storeRepository, ListMyStoresController, ListMyStoresUseCase

### Community 76 - "Grupo getPendingDevices/index.ts"
Cohesion: 0.22
Nodes (6): GetPendingDevicesController, GetPendingDevicesUseCase, cacheProvider, getPendingDevicesController, getPendingDevicesUseCase, IGetPendingDevicesController

### Community 77 - "Grupo forgotPasswordSendEmail/index.ts"
Cohesion: 0.18
Nodes (8): ForgotPasswordSendEmailController, dnsEmailValidationProvider, forgotPasswordSendEmailController, forgotPasswordSendEmailUsecase, IForgotPasswordSendEmailController, prismaResetPassword, resendMailProvider, userRepository

### Community 78 - "Grupo registerEmployee/index.ts"
Cohesion: 0.20
Nodes (8): cacheRedisProvider, IRegisterEmployeeController, registerEmployeeController, registerEmployeeUseCase, storeRepository, userRepository, RegisterEmployeeController, RegisterEmployeeUseCase

### Community 79 - "Grupo udateUserStatus/index.ts"
Cohesion: 0.20
Nodes (8): cacheProvider, IUpdateUserStatusController, storeRepository, updateUserStatusController, updateUserStatusUseCase, userRepository, UpdateUserStatusController, UpdateUserStatusUseCase

### Community 80 - "Grupo updateUserName/index.ts"
Cohesion: 0.20
Nodes (8): cacheProvider, IUpdateUserNameController, storeRepository, updateUserNameController, updateUserNameUseCase, userRepository, UpdateUserNameController, UpdateUserNameUseCase

### Community 81 - "Grupo prisma.js"
Cohesion: 0.20
Nodes (5): args, dbMatch, envContent, envPath, rl

### Community 83 - "Grupo sale.routes.ts"
Cohesion: 0.24
Nodes (7): saleRouteBuilder, saleRoutes, getSalesSummarySchema, makeSaleSchema, paymentItemSchema, PaymentMethodSchema, makeSaleController

### Community 85 - "Grupo updateStoreData/index.ts"
Cohesion: 0.27
Nodes (7): redisProvider, storeRepository, updateStoreDataController, updateStoreDataUseCase, ControllerDTO, UpdateStoreDataController, UpdateStoreDataUseCase

### Community 86 - "Grupo product.repository.prisma.ts"
Cohesion: 0.36
Nodes (5): BuildProductProps, ProductProps, baseBuildProps, baseRestoreProps, BulkDecrementItem

### Community 87 - "Grupo getPlans/index.ts"
Cohesion: 0.31
Nodes (4): GetPlansController, GetPlansUseCase, getPlansController, getPlansUseCase

### Community 88 - "Grupo processOverdueSubscriptions/index.ts"
Cohesion: 0.29
Nodes (6): node-cron@^4.2.1, node-cron, processOverdueSubscriptionsUseCase, redisCacheProvider, storeRepository, startCronJobs()

### Community 89 - "Grupo makeStockEntry/index.ts"
Cohesion: 0.25
Nodes (7): addStockEntryService, makeStockEntryController, makeStockEntryUseCase, prismaUnitOfWork, redisCacheProvider, storeRepository, userRepository

### Community 90 - "Grupo MakeStockEntryController.ts"
Cohesion: 0.29
Nodes (4): MakeStockEntryController, MakeStockEntryControllerRequestDTO, MakeStockEntryUseCase, MakeStockEntryUseCaseResponseDTO

### Community 93 - "Grupo generateFirstSubscriptionPix/index.ts"
Cohesion: 0.25
Nodes (7): calculator, generateFirstSubscriptionPixController, generateSubscriptionPixUseCase, invoiceRepository, paymentProvider, storeRepository, userRepository

### Community 94 - "Conceitos de domínio (Docs.txt)"
Cohesion: 0.33
Nodes (7): Comanda / bill (domínio), bill_code (prefixo 202), GTIN-13, Produto (domínio), Venda / sale (domínio), Pagamentos da venda (1:N), Usuário (domínio)

### Community 95 - "Grupo user.spec.ts"
Cohesion: 0.40
Nodes (4): BuildUserProps, baseBuildProps, baseRestoreProps, UserProps

### Community 96 - "Grupo BillStatus"
Cohesion: 0.50
Nodes (4): BillStatus, ABERTA, CANCELADA, FECHADA

## Knowledge Gaps
- **31 isolated node(s):** `ABERTA`, `FECHADA`, `CANCELADA`, `ABERTA`, `FECHADA` (+26 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 644 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `Webhook de pagamento` to `Orquestração de casos de uso`, `Contratos, cache e AppError`, `Realizar venda`, `Entidade e repositório User`, `Entidade e repositório Bill`, `Controllers agnósticos`, `Planos e ativação de loja`, `Comanda física`, `Unit of Work`, `Rotas de produto e upload`, `Segurança de rotas`, `PIX e renovação de assinatura`, `Rotas e códigos de comanda`, `Eventos de comanda e fechamento`, `Cadastro provisório`, `Provider AbacatePay`, `Erros de domínio`, `Grupo IBillRepository`, `Grupo LoginUseCase.ts`, `Grupo RegisterStagedUserUseCase.ts`, `Grupo CheckVerificationCodeStageUserUseCase.ts`, `Grupo getUsersData/index.ts`, `Grupo IQueueProvider`, `Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts`, `Grupo FetchSalesSummaryByPeriodUseCase.ts`, `Grupo SendVerificationCodeToEmailAgain/index.ts`, `Grupo GetAllProductsUseCase.ts`, `Grupo ITokenProvider`, `Grupo PrismaStoreRepository`, `Grupo updateStoreIcon/index.ts`, `Grupo routes/index.ts`, `Grupo user.repository.prisma.ts`, `Grupo PrismaProductRepository`, `Grupo UpdateProductIconUseCase.ts`, `Grupo CheckPaymentStatusUseCase.ts`, `Grupo ListStockEntriesUseCase.ts`, `Grupo checkIfBillCodeExists/index.ts`, `Grupo getPhysicalBilllCodes/index.ts`, `Grupo updateProduct/index.ts`, `Grupo loginIntoStore/index.ts`, `Grupo .execute()`, `Grupo getOpenBillByGtinCode/index.ts`, `Grupo getPlanAndPlanStatus/index.ts`, `Grupo getStoreData/index.ts`, `Grupo listMyStores/index.ts`, `Grupo product.repository.prisma.ts`, `Grupo MakeStockEntryController.ts`, `Grupo .execute()`?**
  _High betweenness centrality (0.200) - this node is a cross-community bridge._
- **What connects `ABERTA`, `FECHADA`, `CANCELADA` to the rest of the system?**
  _31 weakly-connected nodes found - possible missing edges._
- **Should `Orquestração de casos de uso` be split into smaller, more focused modules?**
  _Cohesion score 0.05698778833107191 - nodes in this community are weakly interconnected._
- **Why does `express` connect `Grupo express` to `Contratos, cache e AppError`, `Dependências de desenvolvimento`, `Realizar venda`, `Planos e ativação de loja`, `Unit of Work`, `Dependências de produção`, `Rotas de produto e upload`, `Segurança de rotas`, `PIX e renovação de assinatura`, `Rotas e códigos de comanda`, `Eventos de comanda e fechamento`, `Cadastro provisório`, `Provider AbacatePay`, `Webhook de pagamento`, `Grupo IBillRepository`, `Grupo confirmDevice/index.ts`, `Grupo CheckVerificationCodeStageUserUseCase.ts`, `Grupo FindAllOpenBillsUseCase.ts`, `Grupo FetchSalesSummaryByPeriodUseCase.ts`, `Grupo SendVerificationCodeToEmailAgain/index.ts`, `Grupo GetAllProductsUseCase.ts`, `Grupo login/index.ts`, `Grupo forgotPasswordVerifyResetPasswordToken/index.ts`, `Grupo ITokenProvider`, `Grupo updateStoreIcon/index.ts`, `Grupo routes/index.ts`, `Grupo UpdateProductIconUseCase.ts`, `Grupo CheckPaymentStatusUseCase.ts`, `Grupo RedisCacheProvider`, `Grupo ListStockEntriesUseCase.ts`, `Grupo GetPaginatedSalesUseCase/index.ts`, `Grupo checkIfBillCodeExists/index.ts`, `Grupo getPhysicalBilllCodes/index.ts`, `Grupo updateProduct/index.ts`, `Grupo loginIntoStore/index.ts`, `Grupo getOpenBillByGtinCode/index.ts`, `Grupo getPlanAndPlanStatus/index.ts`, `Grupo getStoreData/index.ts`, `Grupo setPermanentPassword/index.ts`, `Grupo updateUserPassword/index.ts`, `Grupo getPendingDevices/index.ts`, `Grupo forgotPasswordSendEmail/index.ts`, `Grupo registerEmployee/index.ts`, `Grupo udateUserStatus/index.ts`, `Grupo updateUserName/index.ts`, `Grupo updateStoreData/index.ts`, `Grupo getPlans/index.ts`, `Grupo MakeStockEntryController.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `Contratos, cache e AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.1393939393939394 - nodes in this community are weakly interconnected._
- **Why does `User` connect `Entidade e repositório User` to `Orquestração de casos de uso`, `Contratos, cache e AppError`, `Realizar venda`, `Controllers agnósticos`, `Planos e ativação de loja`, `Unit of Work`, `PIX e renovação de assinatura`, `Eventos de comanda e fechamento`, `Erros de domínio`, `Token de redefinição de senha`, `Grupo IBillRepository`, `Grupo LoginUseCase.ts`, `Grupo RegisterStagedUserUseCase.ts`, `Grupo CheckVerificationCodeStageUserUseCase.ts`, `Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts`, `Grupo user.repository.prisma.ts`, `Grupo UpdateProductIconUseCase.ts`, `Grupo staged_user.repository.prisma.ts`, `Grupo .execute()`, `Grupo .execute()`, `Grupo user.spec.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `Dependências de desenvolvimento` be split into smaller, more focused modules?**
  _Cohesion score 0.06342494714587738 - nodes in this community are weakly interconnected._