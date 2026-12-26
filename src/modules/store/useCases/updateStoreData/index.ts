import { UpdateStoreDataController } from "./UpdateStoreDataController.js";
import { UpdateStoreDataUseCase } from "./UpdateStoreDataUseCase.js";

import { PrismaStoreRepository } from "../../repositories/implementations/prisma/store.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const redisProvider: RedisCacheProvider = new RedisCacheProvider();

const updateStoreDataUseCase: UpdateStoreDataUseCase = new UpdateStoreDataUseCase(storeRepository, redisProvider);

const IUpdateStoreDataController: IController = new UpdateStoreDataController(updateStoreDataUseCase);
const updateStoreDataController: RequestHandler = expressRouteAdapter(IUpdateStoreDataController);

export { updateStoreDataController }