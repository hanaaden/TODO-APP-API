import { Router } from "express";
import { UpdateTask } from "../controllers/updateTask.controller";

const router = Router()
router.put("/updatetask/:id" , UpdateTask)

export default router