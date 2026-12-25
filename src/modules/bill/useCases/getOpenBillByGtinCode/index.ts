import { GetOpenBillByGtinCodeUseCase } from "./GetOpenBillByGtinCodeUseCase.js";
import { GetOpenBillByGtinCodeController } from "./GetOpenBillByGtinCodeController.js";
import { PrismaBillRepository } from "../../repositories/implementations/prisma/bill.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const billRepository: PrismaBillRepository  = new PrismaBillRepository();

const getOpenBillByGtinCodeUseCase: GetOpenBillByGtinCodeUseCase = new GetOpenBillByGtinCodeUseCase(billRepository)

const IGetOpenBillByGtinCodeController: IController= new GetOpenBillByGtinCodeController(getOpenBillByGtinCodeUseCase);

const getOpenBillByGtinCodeController: RequestHandler = expressRouteAdapter(IGetOpenBillByGtinCodeController)

export { getOpenBillByGtinCodeController }