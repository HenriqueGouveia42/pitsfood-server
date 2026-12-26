import { GetPlansController } from "./GetPlansController.js";
import { GetPlansUseCase } from "./GetPlansUseCase.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const getPlansUseCase: GetPlansUseCase = new GetPlansUseCase();
const IGetPlansController: IController = new GetPlansController(getPlansUseCase);
const getPlansController: RequestHandler = expressRouteAdapter(IGetPlansController);

export { getPlansController }
