import express from "express";
import { databaseConnections } from "./database/index.js";
import { env } from "../config/index.js"; 
import authRouter from './modules/auth/auth.controller.js'
import { globalErrorHandler } from "./common/utils/responce/error.responce.js";

export const bootstrap = async () => {
  const app = express();

  app.use(express.json()); //el data lma btgili buffer howa bi7wlha l json object lwkanet gaia mn post aw patch aw put
  app.use('/auth', authRouter)
  
  await databaseConnections();

 
  
  (app.get("/", (req, res) => {
    res.json({ message: "server is runnung" });
  })), // api 3shan n3ml test ll server , de m3mola 3shan 22dr 23mlha run 3la el browser bta3i
    
  
    app.use(globalErrorHandler)

    app.use("{*dummy}", (req, res) => {res.status(404).json({ message: "route not found" });});


    app.listen(env.port, () => {
      console.log(`server is running on port ${env.port}`);
    });
};
