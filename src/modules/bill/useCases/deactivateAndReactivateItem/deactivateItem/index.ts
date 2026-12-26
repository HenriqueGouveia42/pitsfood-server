import { DeactivateItemController } from "./DeactivateItemController.js";
import { DeactivateItemUseCase } from "./DeactivateItemUseCase.js";

import { PrismaBillRepository } from "../../../repositories/implementations/prisma/bill.repository.prisma.js";
import { PrismaUserRepository } from "../../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { RedisEventPublisher } from "../../../../../shared/infra/providers/implementations/eventPublisher/RedisEventPublisher.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const billRepository: PrismaBillRepository = new PrismaBillRepository();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const eventPublisher: RedisEventPublisher = new RedisEventPublisher();

const deactivateItemUseCase: DeactivateItemUseCase = new DeactivateItemUseCase(
    billRepository,
    userRepository,
    storeRepository,
    eventPublisher
);

const IDeactivateItemController: DeactivateItemController = new DeactivateItemController(
    deactivateItemUseCase
);

const deactivateItemController: RequestHandler = expressRouteAdapter(IDeactivateItemController)

export { deactivateItemController }