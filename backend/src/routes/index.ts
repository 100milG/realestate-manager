import { Router } from "express";
import { healthRouter } from "./health";
import { authRouter } from "./auth";
import { propertiesRouter } from "./properties";

export const apiRouter = Router();

apiRouter.use(healthRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/properties", propertiesRouter);
