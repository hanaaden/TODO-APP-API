import { Router } from "express";
import { deletetask } from "../controllers/deleteTask.controller";


const router = Router()

router.delete("/deletetask/:id" , deletetask )

export default router