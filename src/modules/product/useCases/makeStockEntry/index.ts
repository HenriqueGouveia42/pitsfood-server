import { MakeStockEntryController } from "./MakeStockEntryController.js";
import { MakeStockEntryUseCase } from "./MakeStockEntryUseCase.js";

import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";

import { PrismaUnitOfWork } from "../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import { AddStockEntryService } from "./services/AddStockEntryService.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const redisCacheProvider: RedisCacheProvider = new RedisCacheProvider();

const prismaUnitOfWork: PrismaUnitOfWork = new PrismaUnitOfWork();
const addStockEntryService: AddStockEntryService = new AddStockEntryService(prismaUnitOfWork);

const makeStockEntryUseCase: MakeStockEntryUseCase = new MakeStockEntryUseCase(
    userRepository,
    storeRepository,
    addStockEntryService, // O PrismaProductRepository solto sai, o Service entra
    redisCacheProvider
);

const IMakeStockEntryController: IController = new MakeStockEntryController(makeStockEntryUseCase);
const makeStockEntryController: RequestHandler = expressRouteAdapter(IMakeStockEntryController);

export { makeStockEntryController };
