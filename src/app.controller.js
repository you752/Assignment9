import express from "express";
import { connectDB } from "./database/connenction.js";
import userRouter from "./module/user/user.controller.js";
import noteRouter from "./module/note/note.controller.js";
import { getEnv } from "../config/env.service.js";

export const bootstrap = async () => {
  const app = express();
  app.use(express.json());
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);
  await connectDB();
  app.listen(getEnv("PORT"), () => {
    console.log("server is running");
  });

  console.log("App is bootstrapping...");
};
