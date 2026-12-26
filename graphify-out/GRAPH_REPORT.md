# Graph Report - pitsfood-server  (2026-12-26)

## Corpus Check
- 332 files · ~57,015 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .toml 1, .prisma 1)

## Summary
- 1897 nodes · 5054 edges · 101 communities (82 shown, 19 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 239 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `34eaf198`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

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
- Grupo .execute()
- Conceitos de domínio (Docs.txt)
- Grupo user.spec.ts
- Grupo BillStatus
- Grupo .buildStore()
- Grupo payment.config.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 157 edges
2. `IController` - 107 edges
3. `User` - 84 edges
4. `Store` - 79 edges
5. `IUserRepository` - 75 edges
6. `IStoreRepository` - 67 edges
7. `ICacheProvider` - 67 edges
8. `express` - 64 edges
9. `Product` - 54 edges
10. `DomainError` - 53 edges

## Surprising Connections (you probably didn't know these)
- `IGetAllProductsRequest` --references--> `UserRole`  [EXTRACTED]
  src/modules/product/useCases/getAllProducts/GetAllProductsUseCase.ts → src/modules/user/entities/user.ts
- `RequestDTO` --references--> `UserRole`  [EXTRACTED]
  src/modules/product/useCases/listStockEntries/ListStockEntriesUseCase.ts → src/modules/user/entities/user.ts
- `BuildSaleParams` --references--> `UserRole`  [EXTRACTED]
  src/modules/sale/entities/sale.ts → src/modules/user/entities/user.ts
- `IPayLoad` --references--> `UserRole`  [EXTRACTED]
  src/shared/infra/http/middlewares/makeAuthMiddleware.ts → src/modules/user/entities/user.ts
- `PlanConfig` --references--> `UserRole`  [EXTRACTED]
  src/config/plans.config.ts → src/modules/user/entities/user.ts

## Import Cycles
- None detected.

## Communities (101 total, 19 thin omitted)

### Community 0 - "Orquestração de casos de uso"
Cohesion: 0.05
Nodes (9): IProductRepository, cacheProvider, storeRepository, updateUserDataController, updateUserDataUseCase, userRepository, UpdateUserDataController, UpdateUserDataUseCase (+1 more)

### Community 1 - "Contratos, cache e AppError"
Cohesion: 0.13
Nodes (22): bcryptjs, RequestDTO, ResponseDTO, IRequest, MakeStockEntryUseCaseRequestDTO, UpdateProductUseCaseRequest, IRequest, IGetStoreDataUseCaseRequest (+14 more)

### Community 2 - "Dependências de desenvolvimento"
Cohesion: 0.06
Nodes (43): author, description, devDependencies, concurrently@^10.0.3, dotenv-cli@^11.0.0, prisma@^6.19.2, tsup@^8.5.1, tsx@^4.22.5 (+35 more)

### Community 3 - "Realizar venda"
Cohesion: 0.12
Nodes (11): CloseSaleService, billRepository, closeSaleService, makeSaleUseCase, prismaUnitOfWork, productRepository, userRepository, MakeSaleController (+3 more)

### Community 4 - "Entidade e repositório User"
Cohesion: 0.05
Nodes (12): GenerateFirstSubscriptionPixController, GenerateFirstSubscriptionPixUseCase, calculator, generateFirstSubscriptionPixController, generateSubscriptionPixUseCase, IGenerateFirstSubscriptionPixController, invoiceRepository, paymentProvider (+4 more)

### Community 6 - "Controllers agnósticos"
Cohesion: 0.09
Nodes (29): BillCodeExistsController, DeactivateItemController, ReactivateItemController, CreateStoreControllerInputDTO, useCaseResponseDTO, IGetStoreDataUseCaseResponse, UseCaseResponseDTO, LoginIntoStoreResult (+21 more)

### Community 7 - "Planos e ativação de loja"
Cohesion: 0.10
Nodes (23): PLAN_LIMITS, PlanConfig, SubscriptionPlan, EMPREENDEDOR, EXTENDED, NONE, PREMIUM, BuildSubscriptionInvoiceProps (+15 more)

### Community 8 - "Rotas e schemas de usuário"
Cohesion: 0.11
Nodes (14): userRouteBuilder, approveDeviceByManagerSchema, confirmDeviceSchema, forgotPasswordSendEmailSchema, forgotPasswordVerifyResetTokenSchema, getUsersDataSchema, loginSchema, registerEmployeeSchema (+6 more)

### Community 9 - "Repositórios e autorização de dispositivo"
Cohesion: 0.14
Nodes (7): UpdateProductUseCase, IStoreRepository, ProcessOverdueSubscriptionsUseCase, IUserRepository, AuthorizeDeviceService, ICacheProvider, IStorageProvider

### Community 10 - "Docker Compose"
Cohesion: 0.07
Nodes (30): build, command, depends_on, environment, restart, context, dockerfile, redis (+22 more)

### Community 13 - "Unit of Work"
Cohesion: 0.09
Nodes (15): Affiliate, AffiliateProps, IAffiliateRepository, IPhysicalBillRepository, StockEntryProps, IStockEntryRepository, AddStockEntryService, AddStockRepos (+7 more)

### Community 16 - "Entidade Sale"
Cohesion: 0.09
Nodes (3): Sale, PrismaSaleRepository, ICloseSaleRequest

### Community 17 - "Dependências de produção"
Cohesion: 0.06
Nodes (32): dependencies, @aws-sdk/client-s3@^3.988.0, axios@^1.13.4, bcryptjs@^3.0.3, cookie-parser@^1.4.7, cors@^2.8.5, decimal.js@^10.6.0, dotenv@^17.2.3 (+24 more)

### Community 18 - "Rotas de produto e upload"
Cohesion: 0.29
Nodes (6): multer, uploadConfig, productRouteBuilder, upload, CreateProductSchema, ListStockEntriesSchema

### Community 20 - "Segurança de rotas"
Cohesion: 0.16
Nodes (12): authRateLimiter, publicRateLimiter, tenantRateLimiter, authMiddleware, cacheProvider, ensureDeviceIsAuthorizedMiddleware, ensureSubscriptionActiveMiddleware, preAuthMiddleware (+4 more)

### Community 21 - "PIX e renovação de assinatura"
Cohesion: 0.11
Nodes (18): zod, storeRouteBuilder, upload, checkPaymentStatusSchema, createStoreSchema, generateFirstSubscriptionPixSchema, getPlansSchema, getStoreDataSchema (+10 more)

### Community 22 - "Rotas e códigos de comanda"
Cohesion: 0.15
Nodes (11): billRouteBuilder, batchAddItemsSchema, billCodeRegex, itemSchema, billCodeExistsSchema, billCodeRegex, billItemParamsSchema, findAllOpenBillsSchema (+3 more)

### Community 23 - "Eventos de comanda e fechamento"
Cohesion: 0.12
Nodes (15): AdditionRepos, IBatchAddItemsRequest, product_gtin_quantity, DeactivateItemUseCase, inputDTO, billRepository, deactivateItemController, deactivateItemUseCase (+7 more)

### Community 24 - "Cadastro provisório"
Cohesion: 0.12
Nodes (9): bcryptjsHashedStringProvider, dnsEmailValidator, prismaStagedUserRepository, prismaUserRepository, registerStagedUserUseCase, resendMailProvider, RegisterStagedUserController, RegisterStagedUserUseCase (+1 more)

### Community 25 - "Entidade Store"
Cohesion: 0.05
Nodes (3): Store, InMemoryStoreRepository, PrismaStoreRepository

### Community 26 - "Provider AbacatePay"
Cohesion: 0.22
Nodes (7): ISimulateSubscriptionPaymentController, paymentProvider, simulateSubscriptionPaymentController, simulateSubscriptionPaymentUseCase, subscriptionInvoiceRepository, SimulateSubscriptionPaymentController, SimulateSubscriptionPaymentUseCase

### Community 27 - "Webhook de pagamento"
Cohesion: 0.09
Nodes (10): generateValid4DigitsPhysicalCodes(), CreateProductController, CreateProductUseCase, IUpdatedProductController, CheckPaymentStatusResponse, IRequest, AppError, ensureFileUploadedMiddleware() (+2 more)

### Community 29 - "Token de redefinição de senha"
Cohesion: 0.13
Nodes (3): PasswordResetToken, PrismaResetPassword, IUpdateForgottenPassword

### Community 30 - "Grupo IBillRepository"
Cohesion: 0.29
Nodes (6): billRepository, IReactivateItemController, reactivateItemController, reactivateItemUseCase, storeRepository, userRepository

### Community 31 - "Grupo LoginUseCase.ts"
Cohesion: 0.09
Nodes (21): DeviceAuthorizationChallengeService, IDeviceAuthorizationChallengeService, GetPendingDevicesUseCaseOutputDTO, cacheProvider, deviceAuthorizationChallenge, hashedStringProvider, ILoginController, jwtProvider (+13 more)

### Community 32 - "Grupo confirmDevice/index.ts"
Cohesion: 0.11
Nodes (14): ConfirmDeviceController, ConfirmDeviceControllerInputDTO, ConfirmDeviceUseCase, authorizeDeviceService, cacheProvider, confirmDeviceController, confirmDeviceUseCase, IConfirmDeviceController (+6 more)

### Community 33 - "Grupo compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, declaration, declarationMap, exactOptionalPropertyTypes, isolatedModules, jsx, module, moduleDetection (+12 more)

### Community 34 - "Grupo RegisterStagedUserUseCase.ts"
Cohesion: 0.20
Nodes (10): MAX_QUANTITY_STORES_PER_PAYING_USER, SYSTEM_NAME, SYSTEM_NAME_DIMINUTIVE, SendVerificationCodeToEmailUseCaseRequest, InputDTO, OutputDTO, ResendMailProvider, IMailProvider (+2 more)

### Community 35 - "Grupo CheckVerificationCodeStageUserUseCase.ts"
Cohesion: 0.12
Nodes (12): stagedUserRouteBuilder, stagedUserRoutes, DeleteStagedUserAndCreateUserService, CheckVerificationCodeStageUserController, CheckVerificationCodeStageUserUseCase, checkVerificationCodeStageUserController, checkVerificationCodeStageUserUseCase, deleteStagedUserAndCreateUserService (+4 more)

### Community 36 - "Grupo getUsersData/index.ts"
Cohesion: 0.22
Nodes (7): GetUsersDataController, GetUsersDataUseCase, getUsersDataController, getUsersDataUseCase, IGetUsersDataController, redisCacheProvider, userRepository

### Community 37 - "Grupo FindAllOpenBillsUseCase.ts"
Cohesion: 0.06
Nodes (14): IBillRepository, BillCodeExistsUseCase, RequestDTO, ReactivateItemUseCase, FindAllOpenBillsController, FindAllOpenBillsUseCase, OpenBillItemDTO, findAllOpenBillsController (+6 more)

### Community 38 - "Grupo IQueueProvider"
Cohesion: 0.25
Nodes (4): IRequest, IResponse, RequestSalesSummaryUseCase, IQueueProvider

### Community 39 - "Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts"
Cohesion: 0.08
Nodes (20): MAX_FAILED_ATTEMPTS, IPasswordResetRepository, UpdateForgottenPasswordAndConsumeTokenService, IWhiteListViaAuthTokenVersionService, WhiteListInputDTO, WhiteListOutputDTO, WhiteListViaAuthTokenVersionService, ForgotPasswordVerifyResetPasswordTokenController (+12 more)

### Community 40 - "Grupo express"
Cohesion: 0.21
Nodes (8): BatchAddItemsController, product_gtin_quantity, RequestDTO, BatchAddItemsUseCase, batchAddItemsController, batchAddItemsUseCase, IBatchAddItemsController, prismaUnitOfWork

### Community 41 - "Grupo FetchSalesSummaryByPeriodUseCase.ts"
Cohesion: 0.16
Nodes (11): PaymentBreakdownDTO, ProductBreakdownDTO, SalesReportDTO, FetchSalesSummaryByPeriodController, FetchSalesSummaryByPeriodUseCase, IFetchSalesSummaryByPeriodRequestDTO, IFetchSalesSummaryByPeriodResponseDTO, bullMqqProvider (+3 more)

### Community 42 - "Grupo SendVerificationCodeToEmailAgain/index.ts"
Cohesion: 0.14
Nodes (9): StagedUserNodeMailerSendEmail, IStagedUserSendEmail, prismaStagedUserRepository, prismaUserRepository, sendVerificationCodeToEmailAgainUseCase, stagedUserNodeMailerSendEmail, SendVerificationCodeToEmailAgainController, SendVerificationCodeToEmailAgainUseCase (+1 more)

### Community 43 - "Grupo subscriptionInvoice.spec.ts"
Cohesion: 0.18
Nodes (8): vitest@^4.1.4, vitest, BuildStoreProps, baseBuildProps, baseStoreProps, baseBuildProps, baseRestoreProps, SubscriptionInvoiceProps

### Community 44 - "Grupo GetAllProductsUseCase.ts"
Cohesion: 0.18
Nodes (8): GetAllProductsController, GetAllProductsUseCase, IGetAllProductsRequest, IGetAllProductsResponse, getAllActiveProductsUseCase, getAllProductsController, productRepository, redisCacheProvider

### Community 45 - "Grupo login/index.ts"
Cohesion: 0.11
Nodes (13): ApproveDeviceByManagerController, ApproveDeviceByManagerUseCase, approveDeviceByManagerController, approveDeviceByManagerUsecase, authorizeDeviceService, cacheProvider, IApproveDeviceByManagerController, storeRepository (+5 more)

### Community 46 - "Grupo scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check-branch, db, dev, dev:api, dev:tunnel, dev:worker (+8 more)

### Community 47 - "Grupo forgotPasswordVerifyResetPasswordToken/index.ts"
Cohesion: 0.18
Nodes (10): SubscriptionStatus, ACTIVE, CANCELED, NONE, PAST_DUE, StoreProps, SubscriptionPlanAndStatus, useCaseRequestDTO (+2 more)

### Community 48 - "Grupo ITokenProvider"
Cohesion: 0.26
Nodes (7): jsonwebtoken, ITokenProvider, IPayLoad, makeAuthMiddleware(), IPreAuthPayload, makePreAuthMiddleware(), cacheProvider

### Community 49 - "Grupo PrismaStoreRepository"
Cohesion: 0.23
Nodes (5): ioredis@^5.10.1, ioredis, BullMQQueueProvider, queueRedisConnection, IQueueOptions

### Community 50 - "Grupo updateStoreIcon/index.ts"
Cohesion: 0.21
Nodes (9): cacheProvider, IUpdateStoreIconController, storageProvider, storeRepository, updateStoreIconController, updateStoreIconUseCase, userRepository, UpdateStoreIconController (+1 more)

### Community 51 - "Grupo routes/index.ts"
Cohesion: 0.18
Nodes (8): express, app, ensureStoreSelectedMiddleware(), domainErrorStatusMap, globalErrorMiddleware(), makeWebhookSecretMiddleware(), safeEqual(), router

### Community 52 - "Grupo user.repository.prisma.ts"
Cohesion: 0.25
Nodes (6): @prisma/client, PrismaAffiliateRepository, PrismaSaleWithRelations, PrismaUsersWithDevices, adapter, prisma

### Community 54 - "Grupo UpdateProductIconUseCase.ts"
Cohesion: 0.19
Nodes (9): cacheProvider, productRepository, storageProvider, storeRepository, updateProductIconController, updateProductIconUseCase, userRepository, UpdateProductIconController (+1 more)

### Community 55 - "Grupo staged_user.repository.prisma.ts"
Cohesion: 0.43
Nodes (4): BuildStagedUserProps, StagedUserProps, IStagedUserRepository, CheckVerificationCodeStagedUserRequestUseCase

### Community 56 - "Grupo CheckPaymentStatusUseCase.ts"
Cohesion: 0.22
Nodes (6): CheckPaymentStatusController, CheckPaymentStatusUseCase, checkPaymentStatusController, checkPaymentStatusUseCase, ICheckPaymentStatusController, invoiceRepository

### Community 57 - "Grupo handleAbacateWebhook/index.ts"
Cohesion: 0.15
Nodes (9): CreateStoreController, CreateStoreUseCase, createStoreController, createStoreUseCase, ICreateStoreController, prismaUnitOfWork, storeRepository, userRepository (+1 more)

### Community 58 - "Grupo RedisCacheProvider"
Cohesion: 0.22
Nodes (7): cacheProvider, IUnauthorizeDeviceController, storeRepository, unauthorizeDeviceController, unauthorizeDeviceUseCase, userRepository, UnauthorizeDeviceUseCase

### Community 59 - "Grupo ProcessSalesSummaryJob.ts"
Cohesion: 0.15
Nodes (12): bullmq@^5.76.5, node-cron@^4.2.1, bullmq, node-cron, cacheProvider, processSalesSummaryJob(), saleRepository, processOverdueSubscriptionsUseCase (+4 more)

### Community 60 - "Grupo ListStockEntriesUseCase.ts"
Cohesion: 0.18
Nodes (8): listStockEntriesController, listStockEntriesUseCase, stockEntriesRepository, ListStockEntriesController, EntryDataResponse, ListStockEntriesUseCase, RequestDTO, ResponseDTO

### Community 61 - "Grupo GetPaginatedSalesUseCase/index.ts"
Cohesion: 0.13
Nodes (8): ISaleRepository, GetPaginatedSalesController, GetPaginatedSalesUsecase, GetPaginatedSalesUsecaseInputDTO, GetPaginatedSalesUsecaseOutputDTO, getPaginatedSalesController, getPaginatedSalesUsecase, saleRepository

### Community 62 - "Grupo checkIfBillCodeExists/index.ts"
Cohesion: 0.18
Nodes (8): HandleAbacateWebhookController, cacheProvider, handleAbacateWebhookController, handleAbacateWebhookUseCase, IHandleAbacateWebhookController, invoiceRepository, storeActivationService, uow

### Community 63 - "Grupo getPhysicalBilllCodes/index.ts"
Cohesion: 0.10
Nodes (14): GetPhysicalBIllCodesController, GetPhysicalBIllCodesUseCase, getPhysicalBIllCodesController, getPhysicalBIllCodesUseCase, IGetPhysicalBIllCodesController, physicalBillRepository, redisProvider, cacheProvider (+6 more)

### Community 64 - "Grupo updateProduct/index.ts"
Cohesion: 0.20
Nodes (7): productRepository, redisCacheProvider, storeRepository, updateProductController, updateProductUseCase, userRepository, UpdateProductController

### Community 65 - "Grupo store.routes.ts"
Cohesion: 0.17
Nodes (10): invoiceRepository, IRenewSubscriptionController, paymentProvider, renewSubscriptionController, renewSubscriptionUseCase, storeRepository, subscriptionCalculator, userRepository (+2 more)

### Community 66 - "Grupo loginIntoStore/index.ts"
Cohesion: 0.18
Nodes (9): cacheProvider, ILoginIntoStoreController, jwtProvider, loginIntoStoreController, loginIntoStoreUseCase, storeRepository, userRepository, LoginIntoStoreController (+1 more)

### Community 70 - "Grupo getPlanAndPlanStatus/index.ts"
Cohesion: 0.22
Nodes (6): GetSubscriptionDataController, GetSubscriptionDataUseCase, getSubscriptionDataController, getSubscriptionDataUseCase, IGetSubscriptionDataController, storeRepository

### Community 71 - "Grupo getStoreData/index.ts"
Cohesion: 0.20
Nodes (8): GetStoreDataController, GetStoreDataUseCase, cacheProvider, getStoreDataController, getStoreDataUseCase, IGetStoreDataController, storeRepository, userRepository

### Community 72 - "Grupo setPermanentPassword/index.ts"
Cohesion: 0.20
Nodes (8): ISetPermanentPasswordController, jwtTokenProvider, redisCacheProvider, setPermanentPasswordController, setPermanentPasswordUseCase, userRepository, SetPermanentPasswordController, SetPermanentPasswordUseCase

### Community 73 - "Grupo updateUserPassword/index.ts"
Cohesion: 0.21
Nodes (9): cacheProvider, IUpdateUserPasswordController, storeRepository, updateUserPasswordController, updateUserPasswordCUseCase, userRepository, UpdateUserPasswordController, UpdateUserPasswordControllerInputDTO (+1 more)

### Community 74 - "Grupo UserRole"
Cohesion: 0.15
Nodes (11): BuildUserProps, baseBuildProps, baseRestoreProps, UserProps, UserRole, CAIXA, GESTOR, VENDEDOR (+3 more)

### Community 75 - "Grupo listMyStores/index.ts"
Cohesion: 0.10
Nodes (17): billCodeExistsController, billCodeExistsUseCase, billRep, IBillCodeExistsController, GetOpenBillByGtinCodeController, billRepository, getOpenBillByGtinCodeController, getOpenBillByGtinCodeUseCase (+9 more)

### Community 77 - "Grupo forgotPasswordSendEmail/index.ts"
Cohesion: 0.17
Nodes (8): dnsEmailValidationProvider, forgotPasswordSendEmailController, forgotPasswordSendEmailUsecase, IForgotPasswordSendEmailController, prismaResetPassword, resendMailProvider, userRepository, DnsEmailValidationProvider

### Community 78 - "Grupo registerEmployee/index.ts"
Cohesion: 0.21
Nodes (9): cacheRedisProvider, IRegisterEmployeeController, registerEmployeeController, registerEmployeeUseCase, storeRepository, userRepository, RegisterEmployeeController, RegisterEmployeeUseCase (+1 more)

### Community 79 - "Grupo udateUserStatus/index.ts"
Cohesion: 0.24
Nodes (8): cacheProvider, IUpdateUserStatusController, storeRepository, updateUserStatusController, updateUserStatusUseCase, userRepository, UpdateUserStatusController, UpdateUserStatusUseCase

### Community 80 - "Grupo updateUserName/index.ts"
Cohesion: 0.20
Nodes (8): cacheProvider, IUpdateUserNameController, storeRepository, updateUserNameController, updateUserNameUseCase, userRepository, UpdateUserNameController, UpdateUserNameUseCase

### Community 81 - "Grupo prisma.js"
Cohesion: 0.20
Nodes (5): args, dbMatch, envContent, envPath, rl

### Community 83 - "Grupo sale.routes.ts"
Cohesion: 0.13
Nodes (12): billRoutes, productRoutes, saleRouteBuilder, saleRoutes, getSalesSummarySchema, makeSaleSchema, paymentItemSchema, PaymentMethodSchema (+4 more)

### Community 84 - "Grupo InMemoryStoreRepository"
Cohesion: 0.33
Nodes (5): authorizeRoles(), validateSchema(), RouteConfig, SecurityLevel, TenantGates

### Community 85 - "Grupo updateStoreData/index.ts"
Cohesion: 0.22
Nodes (7): IUpdateStoreDataController, redisProvider, storeRepository, updateStoreDataController, updateStoreDataUseCase, UpdateStoreDataController, UpdateStoreDataUseCase

### Community 86 - "Grupo product.repository.prisma.ts"
Cohesion: 0.09
Nodes (24): decimal.js, BuildProductProps, ProductProps, baseBuildProps, baseRestoreProps, BulkDecrementItem, BuildSaleParams, PaymentMethod (+16 more)

### Community 87 - "Grupo getPlans/index.ts"
Cohesion: 0.31
Nodes (4): GetPlansController, GetPlansUseCase, getPlansUseCase, IGetPlansController

### Community 88 - "Grupo processOverdueSubscriptions/index.ts"
Cohesion: 0.29
Nodes (5): SSE_HEARTBEAT_INTERVAL_IN_MS, activeConnections, SSEController, sseController, redisSubscriber

### Community 89 - "Grupo makeStockEntry/index.ts"
Cohesion: 0.16
Nodes (11): addStockEntryService, makeStockEntryController, makeStockEntryUseCase, prismaUnitOfWork, redisCacheProvider, storeRepository, userRepository, MakeStockEntryController (+3 more)

### Community 90 - "Grupo MakeStockEntryController.ts"
Cohesion: 0.29
Nodes (6): createProductController, createProductUseCase, productRepository, redisCacheProvider, storeRepository, userRepository

### Community 91 - "Grupo ISaleRepository"
Cohesion: 0.33
Nodes (6): InvoiceStatus, CANCELED, FAILED, PAID, PENDING, REFUNDED

### Community 92 - "Grupo .execute()"
Cohesion: 0.60
Nodes (5): formatCNPJ(), matchNumbers(), regexCNPJ, validCalc(), validCNPJ()

### Community 94 - "Conceitos de domínio (Docs.txt)"
Cohesion: 0.33
Nodes (7): Comanda / bill (domínio), bill_code (prefixo 202), GTIN-13, Produto (domínio), Venda / sale (domínio), Pagamentos da venda (1:N), Usuário (domínio)

### Community 96 - "Grupo BillStatus"
Cohesion: 0.14
Nodes (17): BillItemProps, BillProps, billStates, ABERTA, CANCELADA, FECHADA, BuildBillProps, PhysicalBillProps (+9 more)

## Knowledge Gaps
- **31 isolated node(s):** `ABERTA`, `FECHADA`, `CANCELADA`, `ABERTA`, `FECHADA` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 665 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `Webhook de pagamento` to `Orquestração de casos de uso`, `Contratos, cache e AppError`, `Realizar venda`, `Entidade e repositório User`, `Controllers agnósticos`, `Planos e ativação de loja`, `Repositórios e autorização de dispositivo`, `Comanda física`, `Unit of Work`, `Rotas de produto e upload`, `Entradas de estoque`, `Eventos de comanda e fechamento`, `Cadastro provisório`, `Entidade Store`, `Grupo LoginUseCase.ts`, `Grupo RegisterStagedUserUseCase.ts`, `Grupo CheckVerificationCodeStageUserUseCase.ts`, `Grupo FindAllOpenBillsUseCase.ts`, `Grupo IQueueProvider`, `Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts`, `Grupo FetchSalesSummaryByPeriodUseCase.ts`, `Grupo SendVerificationCodeToEmailAgain/index.ts`, `Grupo GetAllProductsUseCase.ts`, `Grupo login/index.ts`, `Grupo forgotPasswordVerifyResetPasswordToken/index.ts`, `Grupo ITokenProvider`, `Grupo routes/index.ts`, `Grupo user.repository.prisma.ts`, `Grupo PrismaProductRepository`, `Grupo UpdateProductIconUseCase.ts`, `Grupo staged_user.repository.prisma.ts`, `Grupo CheckPaymentStatusUseCase.ts`, `Grupo ListStockEntriesUseCase.ts`, `Grupo .execute()`, `Grupo getPlanAndPlanStatus/index.ts`, `Grupo InMemoryStoreRepository`, `Grupo product.repository.prisma.ts`, `Grupo processOverdueSubscriptions/index.ts`, `Grupo makeStockEntry/index.ts`, `Grupo generateFirstSubscriptionPix/index.ts`, `Grupo user.spec.ts`, `Grupo BillStatus`, `Grupo .buildStore()`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **What connects `ABERTA`, `FECHADA`, `CANCELADA` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Orquestração de casos de uso` be split into smaller, more focused modules?**
  _Cohesion score 0.05341614906832298 - nodes in this community are weakly interconnected._
- **Why does `express` connect `Grupo routes/index.ts` to `Contratos, cache e AppError`, `Dependências de desenvolvimento`, `Realizar venda`, `Entidade e repositório User`, `Dependências de produção`, `Rotas de produto e upload`, `Segurança de rotas`, `Eventos de comanda e fechamento`, `Cadastro provisório`, `Provider AbacatePay`, `Webhook de pagamento`, `Grupo IBillRepository`, `Grupo LoginUseCase.ts`, `Grupo confirmDevice/index.ts`, `Grupo CheckVerificationCodeStageUserUseCase.ts`, `Grupo FindAllOpenBillsUseCase.ts`, `Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts`, `Grupo express`, `Grupo FetchSalesSummaryByPeriodUseCase.ts`, `Grupo SendVerificationCodeToEmailAgain/index.ts`, `Grupo GetAllProductsUseCase.ts`, `Grupo forgotPasswordVerifyResetPasswordToken/index.ts`, `Grupo ITokenProvider`, `Grupo updateStoreIcon/index.ts`, `Grupo UpdateProductIconUseCase.ts`, `Grupo CheckPaymentStatusUseCase.ts`, `Grupo handleAbacateWebhook/index.ts`, `Grupo RedisCacheProvider`, `Grupo GetPaginatedSalesUseCase/index.ts`, `Grupo checkIfBillCodeExists/index.ts`, `Grupo getPhysicalBilllCodes/index.ts`, `Grupo store.routes.ts`, `Grupo loginIntoStore/index.ts`, `Grupo getPlanAndPlanStatus/index.ts`, `Grupo getStoreData/index.ts`, `Grupo setPermanentPassword/index.ts`, `Grupo updateUserPassword/index.ts`, `Grupo listMyStores/index.ts`, `Grupo forgotPasswordSendEmail/index.ts`, `Grupo registerEmployee/index.ts`, `Grupo udateUserStatus/index.ts`, `Grupo updateUserName/index.ts`, `Grupo sale.routes.ts`, `Grupo InMemoryStoreRepository`, `Grupo updateStoreData/index.ts`, `Grupo getPlans/index.ts`, `Grupo processOverdueSubscriptions/index.ts`, `Grupo makeStockEntry/index.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `Contratos, cache e AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.12580943570767808 - nodes in this community are weakly interconnected._
- **Why does `IController` connect `Controllers agnósticos` to `Orquestração de casos de uso`, `Entidade e repositório User`, `Provider AbacatePay`, `Grupo LoginUseCase.ts`, `Grupo confirmDevice/index.ts`, `Grupo getUsersData/index.ts`, `Grupo FindAllOpenBillsUseCase.ts`, `Grupo ForgotPasswordVerifyResetPasswordTokenUseCase.ts`, `Grupo express`, `Grupo login/index.ts`, `Grupo updateStoreIcon/index.ts`, `Grupo CheckPaymentStatusUseCase.ts`, `Grupo handleAbacateWebhook/index.ts`, `Grupo checkIfBillCodeExists/index.ts`, `Grupo getPhysicalBilllCodes/index.ts`, `Grupo store.routes.ts`, `Grupo loginIntoStore/index.ts`, `Grupo .execute()`, `Grupo getPlanAndPlanStatus/index.ts`, `Grupo getStoreData/index.ts`, `Grupo setPermanentPassword/index.ts`, `Grupo updateUserPassword/index.ts`, `Grupo listMyStores/index.ts`, `Grupo forgotPasswordSendEmail/index.ts`, `Grupo registerEmployee/index.ts`, `Grupo udateUserStatus/index.ts`, `Grupo updateUserName/index.ts`, `Grupo updateStoreData/index.ts`, `Grupo getPlans/index.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Dependências de desenvolvimento` be split into smaller, more focused modules?**
  _Cohesion score 0.06342494714587738 - nodes in this community are weakly interconnected._