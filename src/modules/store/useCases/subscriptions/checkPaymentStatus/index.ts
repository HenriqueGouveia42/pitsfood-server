import { CheckPaymentStatusUseCase } from "./CheckPaymentStatusUseCase.js";
import { CheckPaymentStatusController } from "./CheckPaymentStatusController.js";
import type { IController } from "../../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

// Importando o repositório correto (Cuidado com o caminho relativo)
import { PrismaSubscriptionInvoiceRepository } from "../../../repositories/implementations/prisma/subscriptionInvoice.repository.prisma.js";

// Instância do Repositório
const invoiceRepository: PrismaSubscriptionInvoiceRepository = new PrismaSubscriptionInvoiceRepository();

// Injeção de Dependência
const checkPaymentStatusUseCase: CheckPaymentStatusUseCase = new CheckPaymentStatusUseCase(invoiceRepository);

const ICheckPaymentStatusController: IController = new CheckPaymentStatusController(checkPaymentStatusUseCase);
const checkPaymentStatusController: RequestHandler = expressRouteAdapter(ICheckPaymentStatusController);

export { checkPaymentStatusController };