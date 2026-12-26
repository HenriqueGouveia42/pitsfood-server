import { RegisterEmployeeUseCase } from "./RegisterEmployeeUseCase.js";
import  { RegisterEmployeeController } from "./RegisterEmployeeController.js"
import { PrismaUserRepository } from "../../repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaStoreRepository } from "../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import { BcryptjsHashedStringProvider } from "../../../../shared/infra/providers/implementations/hashedStringProvider/BcryptjsHashedStringProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const userRepository: PrismaUserRepository = new PrismaUserRepository();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const cacheRedisProvider: RedisCacheProvider = new RedisCacheProvider();
const hashedStringProvider: BcryptjsHashedStringProvider = new BcryptjsHashedStringProvider();

const registerEmployeeUseCase: RegisterEmployeeUseCase = new RegisterEmployeeUseCase(
    userRepository,
    storeRepository,
    cacheRedisProvider,
    hashedStringProvider
);

const IRegisterEmployeeController: IController = new RegisterEmployeeController(
    registerEmployeeUseCase
)

const registerEmployeeController: RequestHandler = expressRouteAdapter(
    IRegisterEmployeeController
)

export { registerEmployeeController }

