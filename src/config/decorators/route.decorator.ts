import "reflect-metadata";
import { CONTROLLER_PREFIX, ROUTES_METADATA } from "../routers/metadata-keys";

export function Controller(prefix: string = ""): ClassDecorator {
  return (target) => {
    if (!Reflect.hasMetadata("routes", target)) {
      Reflect.defineMetadata("routes", [], target);
    }
    Reflect.defineMetadata(CONTROLLER_PREFIX, prefix, target);
  };
}

function createMethodDecorator(
  method: string,
  path: string = "",
): MethodDecorator {
  return (target: Object, propertyKey, descriptor: PropertyDescriptor) => {
    if (!Reflect.hasMetadata(ROUTES_METADATA, target.constructor)) {
      Reflect.defineMetadata(ROUTES_METADATA, [], target.constructor);
    }

    const existingRoutes =
      Reflect.getMetadata(ROUTES_METADATA, target.constructor) || [];

    existingRoutes.push({
      method,
      path,
      handlerName: propertyKey,
    });

    Reflect.defineMetadata(ROUTES_METADATA, existingRoutes, target.constructor);
    return descriptor;
  };
}

export const Get = (path: string = "") => createMethodDecorator("get", path);
export const Post = (path: string = "") => createMethodDecorator("post", path);
export const Put = (path: string = "") => createMethodDecorator("put", path);
export const Delete = (path: string = "") =>
  createMethodDecorator("delete", path);
export const Patch = (path: string = "") =>
  createMethodDecorator("patch", path);

export function getControllerPrefix(target: any): string {
  return Reflect.getMetadata(CONTROLLER_PREFIX, target) || "";
}

export function getRoutes(target: any): Array<{
  method: string;
  path: string;
  handlerName: string | symbol;
}> {
  return Reflect.getMetadata(ROUTES_METADATA, target) || [];
}
