import { ParamType } from "../../shared/types/enum";
import { PARAMS_METADATA } from "../routers/metadata-keys";

const createParamDecorator = (paramType: ParamType, paramName: string) => {
  return function (
    target: Object,
    methodName: string | symbol,
    paramIndexPosition: number,
  ) {
    const existingParams =
      Reflect.getMetadata(PARAMS_METADATA, target, methodName) || [];
    existingParams.push({ index: paramIndexPosition, paramType, paramName });

    Reflect.defineMetadata(PARAMS_METADATA, existingParams, target, methodName);
  };
};

export const Body = (paramName: string) =>
  createParamDecorator(ParamType.BODY, paramName);
export const Param = (paramName: string) =>
  createParamDecorator(ParamType.PARAM, paramName);
export const Query = (paramName: string) =>
  createParamDecorator(ParamType.QUERY, paramName);
export const Res = (paramName: string) =>
  createParamDecorator(ParamType.RES, paramName);

export const getParams = (target: Object, methodName: string | symbol) => {
  return Reflect.getMetadata(
    PARAMS_METADATA,
    Object.getPrototypeOf(target),
    methodName,
  );
};
