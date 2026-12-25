import { FindAllOpenBillsUseCase } from "./FindAllOpenBillsUseCase.js";
import { FindAllOpenBillsController } from "./FindAllOpenBillsController.js";
import { PrismaBillRepository } from "../../repositories/implementations/prisma/bill.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const prismaBillRepository: PrismaBillRepository = new PrismaBillRepository();
const findAllOpenBillsUseCase: FindAllOpenBillsUseCase = new FindAllOpenBillsUseCase(prismaBillRepository);
const IFindAllOpenBillsController: IController = new FindAllOpenBillsController(findAllOpenBillsUseCase)
const findAllOpenBillsController: RequestHandler = expressRouteAdapter(IFindAllOpenBillsController)

export { findAllOpenBillsController }