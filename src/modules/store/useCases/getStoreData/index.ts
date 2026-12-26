import { GetStoreDataController } from "./GetStoreDataController.js";
import { GetStoreDataUseCase } from "./GetStoreDataUseCase.js";
import { PrismaStoreRepository } from "../../repositories/implementations/prisma/store.repository.prisma.js";
import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const cacheProvider: RedisCacheProvider = new RedisCacheProvider();

const getStoreDataUseCase: GetStoreDataUseCase = new GetStoreDataUseCase(storeRepository, userRepository, cacheProvider);
const IGetStoreDataController: IController = new GetStoreDataController(getStoreDataUseCase);
const getStoreDataController: RequestHandler = expressRouteAdapter(IGetStoreDataController)

export { getStoreDataController }