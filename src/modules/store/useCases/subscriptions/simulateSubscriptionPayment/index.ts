import { SimulateSubscriptionPaymentController } from "./SimulateSubscriptionPaymentController.js";
import { SimulateSubscriptionPaymentUseCase } from "./SimulateSubscriptionPaymentUseCase.js";

import { PrismaSubscriptionInvoiceRepository } from "../../../repositories/implementations/prisma/subscriptionInvoice.repository.prisma.js";
import { AbacatePayProvider } from "../../../../../shared/infra/providers/implementations/paymentProvider/AbacatePayProvider.js";
import type { IController } from "../../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const paymentProvider: AbacatePayProvider = new AbacatePayProvider();

const subscriptionInvoiceRepository: PrismaSubscriptionInvoiceRepository = 
    new PrismaSubscriptionInvoiceRepository();

const simulateSubscriptionPaymentUseCase: SimulateSubscriptionPaymentUseCase = 
    new SimulateSubscriptionPaymentUseCase(
        subscriptionInvoiceRepository,
        paymentProvider
    );

const ISimulateSubscriptionPaymentController: IController =
    new SimulateSubscriptionPaymentController(
        simulateSubscriptionPaymentUseCase
    );

const simulateSubscriptionPaymentController: RequestHandler =
    expressRouteAdapter(ISimulateSubscriptionPaymentController);

export { simulateSubscriptionPaymentController }