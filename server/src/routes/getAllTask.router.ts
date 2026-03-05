import { Router } from "express";

import { getAllTaks } from "../controllers/getAllTask.controller";

const router = Router()
router.get("/getalltasks" , getAllTaks)
export default router 