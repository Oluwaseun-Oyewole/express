import { Param } from "../../config/decorators/param.decorator";
import { Controller, Get } from "../../config/decorators/route.decorator";

@Controller("/users")
export class UserController {
  @Get()
  getHello(@Param("id") id: string) {
    return { message: "welcome on board" };
  }

  @Get("/:id")
  getUser(@Param("id") id: string) {
    return { message: `Hello ${id}` };
  }
}
