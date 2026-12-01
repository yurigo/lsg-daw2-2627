
// import { validarCabeceras } from "../middlewares/validateHeaders.middleware.js";

import express from 'express';
import type { Response, Request, NextFunction, RequestHandler, Router } from "express";

import { miPrimerMiddleware } from "../middlewares/miPrimerMiddleware.middleware.js";
import { validateID } from "../middlewares/validateID.js"

const router: Router = express.Router();



interface Data {
    index: number;
    user: {
        id: number,
        name: string,
    } | undefined;
}

declare global {
    namespace Express {
        interface Request {
            DATA: Data;
        }
    }
}


import UsersController from "../controllers/users.controller.js";

const uc = new UsersController();

router.use(miPrimerMiddleware);

router.get("/",  uc.getAllUsers);
router.get("/:ID", validateID, uc.getUser)
router.post("/", uc.insertUser);
router.put("/:ID", validateID, uc.updateUser);
router.delete("/:ID", validateID, uc.deleteUser);


export default router;

