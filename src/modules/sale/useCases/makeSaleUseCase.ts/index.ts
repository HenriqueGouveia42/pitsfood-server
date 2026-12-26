// src/modules/sale/useCases/MakeSale/index.ts

import { MakeSaleController } from "./MakeSaleController.js";
import { MakeSaleUseCase } from "./MakeSaleUseCase.js";

// Repositórios de Leitura (Fora do Túnel)
import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaBillRepository } from "../../../bill/repositories/implementations/prisma/bill.repository.prisma.js";
import { PrismaProductRepository } from "../../../product/repositories/implementations/prisma/product.repository.prisma.js";

// Infraestrutura Transacional (Dentro do Túnel)
import { PrismaUnitOfWork } from "../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import { RedisEventPublisher } from "../../../../shared/infra/providers/implementations/eventPublisher/RedisEventPublisher.js";
import { CloseSaleService } from "../../services/CloseSaleService.js";

// Adaptação para o Express
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

// 1. Instancia os repositórios de leitura
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const billRepository: PrismaBillRepository = new PrismaBillRepository();
const productRepository: PrismaProductRepository = new PrismaProductRepository();

// 2. Instancia a transação
const prismaUnitOfWork: PrismaUnitOfWork = new PrismaUnitOfWork();
const eventPublisher: RedisEventPublisher = new RedisEventPublisher();
const closeSaleService: CloseSaleService = new CloseSaleService(prismaUnitOfWork, eventPublisher);

// 3. Monta o UseCase
const makeSaleUseCase: MakeSaleUseCase = new MakeSaleUseCase(
    closeSaleService,
    productRepository,
    billRepository,
    userRepository
);

const IMakeSaleController: IController = new MakeSaleController(makeSaleUseCase);
const makeSaleController: RequestHandler = expressRouteAdapter(IMakeSaleController);

export { makeSaleController };