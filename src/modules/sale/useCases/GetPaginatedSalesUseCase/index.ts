import { GetPaginatedSalesController } from "./GetPaginatedSalesController.js";
import { GetPaginatedSalesUsecase } from "./GetPaginatedSalesUsecase.js";
import { PrismaSaleRepository } from "../../repositories/implementations/prisma/sale.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const saleRepository: PrismaSaleRepository = new PrismaSaleRepository();
const getPaginatedSalesUsecase: GetPaginatedSalesUsecase = new GetPaginatedSalesUsecase(saleRepository);
const IGetPaginatedSalesController: IController = new GetPaginatedSalesController(getPaginatedSalesUsecase);

const getPaginatedSalesController: RequestHandler = expressRouteAdapter(IGetPaginatedSalesController)

export { getPaginatedSalesController }