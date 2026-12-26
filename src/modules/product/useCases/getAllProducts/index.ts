import { GetAllProductsUseCase } from "./GetAllProductsUseCase.js";
import { PrismaProductRepository } from "../../repositories/implementations/prisma/product.repository.prisma.js";
import { GetAllProductsController } from "./GetAllProductsController.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const redisCacheProvider: RedisCacheProvider = new RedisCacheProvider();
const productRepository = new PrismaProductRepository();
const getAllActiveProductsUseCase: GetAllProductsUseCase = new GetAllProductsUseCase(productRepository, redisCacheProvider);

const IGetAllProductsController: IController = new GetAllProductsController(getAllActiveProductsUseCase);
const getAllProductsController: RequestHandler = expressRouteAdapter(IGetAllProductsController);

export { getAllProductsController }
