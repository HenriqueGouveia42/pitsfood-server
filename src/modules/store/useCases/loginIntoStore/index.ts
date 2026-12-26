import { LoginIntoStoreController } from "./LoginIntoStoreController.js";
import { LoginIntoStoreUseCase } from "./LoginIntoStoreUseCase.js";

import { PrismaStoreRepository } from "../../repositories/implementations/prisma/store.repository.prisma.js";
import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { JwtTokenProvider } from "../../../user/providers/implementations/jwt/token.provider.jwt.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const isCrossDomain: boolean = process.env.NODE_ENV === 'production' || process.env.USING_TUNNEL === 'true';

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const jwtProvider: JwtTokenProvider = new JwtTokenProvider();
const cacheProvider: RedisCacheProvider = new RedisCacheProvider();

const loginIntoStoreUseCase: LoginIntoStoreUseCase = new LoginIntoStoreUseCase(storeRepository, userRepository, jwtProvider, cacheProvider);

const ILoginIntoStoreController: IController = new LoginIntoStoreController(loginIntoStoreUseCase, isCrossDomain);
const loginIntoStoreController: RequestHandler = expressRouteAdapter(ILoginIntoStoreController);

export { loginIntoStoreController }