import { UnauthorizeDeviceController } from "./UnauthorizeDeviceController.js";
import { UnauthorizeDeviceUseCase } from "./UnauthorizeDeviceUseCase.js";

import { PrismaUserRepository } from "../../../repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { RedisCacheProvider } from "../../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const cacheProvider: RedisCacheProvider = new RedisCacheProvider();

const unauthorizeDeviceUseCase: UnauthorizeDeviceUseCase = new UnauthorizeDeviceUseCase(
    userRepository,
    storeRepository,
    cacheProvider
);


const IUnauthorizeDeviceController: UnauthorizeDeviceController = new UnauthorizeDeviceController(
    unauthorizeDeviceUseCase
);

const unauthorizeDeviceController: RequestHandler = expressRouteAdapter(
    IUnauthorizeDeviceController
)

export { unauthorizeDeviceController }