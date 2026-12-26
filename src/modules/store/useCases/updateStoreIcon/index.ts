import { UpdateStoreIconController } from "./UpdateStoreIconController.js";
import { UpdateStoreIconUseCase } from "./UpdateStoreIconUseCase.js";

import { PrismaStoreRepository } from "../../repositories/implementations/prisma/store.repository.prisma.js";
import { S3StorageProvider } from "../../../../shared/infra/providers/implementations/storageProvider/S3StorageProvider.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const storageProvider: S3StorageProvider = new S3StorageProvider();
const cacheProvider: RedisCacheProvider = new RedisCacheProvider();
const userRepository: PrismaUserRepository = new PrismaUserRepository();

const updateStoreIconUseCase: UpdateStoreIconUseCase = new UpdateStoreIconUseCase(
    storeRepository,
    storageProvider,
    cacheProvider,
    userRepository
);
const IUpdateStoreIconController: IController = new UpdateStoreIconController(updateStoreIconUseCase);
const updateStoreIconController: RequestHandler = expressRouteAdapter(IUpdateStoreIconController);

export { updateStoreIconController }