import { ReactivateItemController } from "./ReactivateItemController.js";
import { ReactivateItemUseCase } from "./ReactivateItemUsecase.js";

import { PrismaBillRepository } from "../../../repositories/implementations/prisma/bill.repository.prisma.js";
import { PrismaUserRepository } from "../../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const billRepository: PrismaBillRepository = new PrismaBillRepository();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();

const reactivateItemUseCase: ReactivateItemUseCase = new ReactivateItemUseCase(
    billRepository,
    userRepository,
    storeRepository
);

const IReactivateItemController: ReactivateItemController = new ReactivateItemController(
    reactivateItemUseCase
);

const reactivateItemController: RequestHandler = expressRouteAdapter(IReactivateItemController)

export { reactivateItemController }

