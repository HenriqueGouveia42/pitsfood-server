import { GenerateFirstSubscriptionPixUseCase } from "./GenerateFirstSubscriptionPixUseCase.js";
import { GenerateFirstSubscriptionPixController } from "./GenerateFirstSubscriptionPixController.js";

import { PrismaStoreRepository } from "../../../repositories/implementations/prisma/store.repository.prisma.js";
import { PrismaUserRepository } from "../../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaSubscriptionInvoiceRepository } from "../../../repositories/implementations/prisma/subscriptionInvoice.repository.prisma.js";

import { AbacatePayProvider } from "../../../../../shared/infra/providers/implementations/paymentProvider/AbacatePayProvider.js";
import { SubscriptionCalculator } from "../../../providers/SubscriptionCalculator.js";
import type { IController } from "../../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const storeRepository = new PrismaStoreRepository();
const userRepository = new PrismaUserRepository();
const invoiceRepository = new PrismaSubscriptionInvoiceRepository(); // O novo repo que criamos
const paymentProvider = new AbacatePayProvider(); // O provider que fala com o Abacate
const calculator: SubscriptionCalculator = new SubscriptionCalculator();

const generateSubscriptionPixUseCase = new GenerateFirstSubscriptionPixUseCase(
    storeRepository,
    userRepository,
    paymentProvider,
    invoiceRepository,
    calculator
);

const IGenerateFirstSubscriptionPixController: IController = new GenerateFirstSubscriptionPixController(generateSubscriptionPixUseCase);

const generateFirstSubscriptionPixController: RequestHandler = expressRouteAdapter(IGenerateFirstSubscriptionPixController)

export { generateFirstSubscriptionPixController };