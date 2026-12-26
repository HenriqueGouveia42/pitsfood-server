import { UpdateProductController } from "./UpdateProductController.js";
import { UpdateProductUseCase } from "./UpdateProductUseCase.js";
import { PrismaProductRepository } from "../../repositories/implementations/prisma/product.repository.prisma.js";
import { PrismaUserRepository } from "../../../user/repositories/implementations/prisma/user.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import { PrismaStoreRepository } from "../../../store/repositories/implementations/prisma/store.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";


const productRepository: PrismaProductRepository = new PrismaProductRepository();
const userRepository: PrismaUserRepository = new PrismaUserRepository();
const redisCacheProvider: RedisCacheProvider = new RedisCacheProvider();
const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();

const updateProductUseCase: UpdateProductUseCase = new UpdateProductUseCase(productRepository, userRepository, redisCacheProvider, storeRepository);

const IUpdateProductController: IController = new UpdateProductController(updateProductUseCase);
const updateProductController: RequestHandler = expressRouteAdapter(IUpdateProductController);

export { updateProductController }
