import express from "express";
import { singIn, singOut, singUp } from "../controllers/auth.controllers.js";

const authRouter = express.Router();

authRouter.post("/singup", singUp);
authRouter.post("/singin", singIn);
authRouter.get("/singout", singOut);

export default authRouter;
