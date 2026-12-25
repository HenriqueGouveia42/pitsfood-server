import { UpdateUserStatusController } from "./UpdateUserStatusController.js";
import { UpdateUserStatusUseCase } from "./UpdateUserStatusUseCase.js";

import { PrismaUserRepository } from "../../repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const cacheProvider: RedisCacheProvider = new RedisCacheProvider();

const updateUserStatusUseCase: UpdateUserStatusUseCase = new UpdateUserStatusUseCase(
    userRepository,
    storeRepository,
    cacheProvider
)

const IUpdateUserStatusController: IController = new UpdateUserStatusController(
    updateUserStatusUseCase
)

const updateUserStatusController: RequestHandler = expressRouteAdapter(
    IUpdateUserStatusController
)

export { updateUserStatusController }