import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "../config/config";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: config.DB.host,
  port: Number(config.DB.port),
  username: config.DB.user,
  password: config.DB.password,
  database: config.DB.name,
  synchronize: false,
  logging: config.NODE_ENV === "development",
  entities: [__dirname + "/../modules/**/*.entity{.ts,.js}"],
  migrations: ["src/database/migrations/*.ts"],
});
