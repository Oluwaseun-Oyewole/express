import { NextFunction, Request, Response, Router } from "express";
import { ParamType } from "../../shared/types/enum";
import { getParams } from "../decorators/param.decorator";
import { getControllerPrefix, getRoutes } from "../decorators/route.decorator";

export function registerController(ControllerClass: any): Router {
  const router = Router();
  const instance = new ControllerClass();

  const prefix: string = getControllerPrefix(ControllerClass) || "";
  const routes: Array<{
    method: string;
    path: string;
    handlerName: string | symbol;
  }> = getRoutes(ControllerClass) || [];

  for (const route of routes) {
    const fullPath = prefix + route.path;
    const handlerName = route.handlerName;

    (router as any)[route.method](
      fullPath,
      async (req: Request, res: Response, next: NextFunction) => {
        try {
          const args = resolveParams(req, res, next, instance, handlerName);
          const result = await (instance as any)[handlerName](...args);

          if (result !== undefined && !res.headersSent) {
            res.json(result);
          }
        } catch (error) {
          next(error);
        }
      },
    );
  }

  return router;
}

export const resolveParams = (
  req: Request,
  res: Response,
  next: NextFunction,
  instance: any,
  methodName: string | symbol,
): any[] => {
  const paramsMeta = getParams(instance, methodName);

  if (!paramsMeta || paramsMeta.length === 0) {
    return [];
  }

  const args: any[] = [];

  for (const meta of paramsMeta) {
    let value: any;

    switch (meta.paramType) {
      case ParamType.BODY:
        value = meta.paramName ? req.body[meta.paramName] : req.body;
        break;
      case ParamType.PARAM:
        value = req.params[meta.paramName];
        break;
      case ParamType.QUERY:
        value = req.query[meta.paramName];
        break;
      case ParamType.RES:
        value = res;
        break;
    }

    args[meta.index] = value;
  }

  return args;
};
