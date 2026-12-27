import { ReactivateItemController } from "./ReactivateItemController.js";
import { ReactivateItemUseCase } from "./ReactivateItemUsecase.js";

import { PrismaUnitOfWork } from "../../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import { PrismaUserRepository } from "../../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { RedisEventPublisher } from "../../../../../shared/infra/providers/implementations/eventPublisher/RedisEventPublisher.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const prismaUnitOfWork: PrismaUnitOfWork = new PrismaUnitOfWork();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const eventPublisher: RedisEventPublisher = new RedisEventPublisher();

const reactivateItemUseCase: ReactivateItemUseCase = new ReactivateItemUseCase(
    prismaUnitOfWork,
    userRepository,
    storeRepository,
    eventPublisher
);

const IReactivateItemController: ReactivateItemController = new ReactivateItemController(
    reactivateItemUseCase
);

const reactivateItemController: RequestHandler = expressRouteAdapter(IReactivateItemController)

export { reactivateItemController }

