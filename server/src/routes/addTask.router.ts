import { Router } from "express";

import { AddTask } from "../controllers/addTask.controller";

const router = Router()
router.post("/addtask" , AddTask)
export default router 