import { CreateStoreController } from "./CreateStoreController.js";
import { CreateStoreUseCase } from "./CreateStoreUseCase.js";
import { PrismaStoreRepository } from "../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaUnitOfWork } from "../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const prismaUnitOfWork: PrismaUnitOfWork = new PrismaUnitOfWork();

const createStoreUseCase: CreateStoreUseCase = new CreateStoreUseCase(storeRepository, userRepository, prismaUnitOfWork);
const ICreateStoreController: IController = new CreateStoreController(createStoreUseCase);
const createStoreController: RequestHandler = expressRouteAdapter(ICreateStoreController);

export { createStoreController }