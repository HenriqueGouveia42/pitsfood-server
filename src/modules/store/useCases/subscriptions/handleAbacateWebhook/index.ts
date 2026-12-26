import { HandleAbacateWebhookUseCase } from "./HandleAbacateWebhookUseCase.js";
import { HandleAbacateWebhookController } from "./HandleAbacateWebhookController.js";

import { PrismaSubscriptionInvoiceRepository } from "../../../repositories/implementations/prisma/subscriptionInvoice.repository.prisma.js";
import { StoreActivationService } from "../../../services/uow/StoreActivationService.js";
import { PrismaUnitOfWork } from "../../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import { RedisCacheProvider } from "../../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const cacheProvider: RedisCacheProvider = new RedisCacheProvider();

const uow: PrismaUnitOfWork = new PrismaUnitOfWork();

const storeActivationService: StoreActivationService = new StoreActivationService(
    uow,
    cacheProvider
);

const invoiceRepository: PrismaSubscriptionInvoiceRepository = new PrismaSubscriptionInvoiceRepository();

const handleAbacateWebhookUseCase: HandleAbacateWebhookUseCase = new HandleAbacateWebhookUseCase(
    invoiceRepository,
    storeActivationService
);

const IHandleAbacateWebhookController: IController = new HandleAbacateWebhookController(
    handleAbacateWebhookUseCase
);

const handleAbacateWebhookController: RequestHandler = expressRouteAdapter(IHandleAbacateWebhookController);

export { handleAbacateWebhookController };