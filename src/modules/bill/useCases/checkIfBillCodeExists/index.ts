import { BillCodeExistsController } from "./BillCodeExistsController.js"
import { BillCodeExistsUseCase } from "./BillCodeExistsUseCase.js"
import { PrismaBillRepository } from "../../repositories/implementations/prisma/bill.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const billRep: PrismaBillRepository = new PrismaBillRepository();

const billCodeExistsUseCase: BillCodeExistsUseCase = new BillCodeExistsUseCase(billRep);
const IBillCodeExistsController: IController = new BillCodeExistsController(billCodeExistsUseCase);
const billCodeExistsController: RequestHandler = expressRouteAdapter(IBillCodeExistsController)

export { billCodeExistsController }