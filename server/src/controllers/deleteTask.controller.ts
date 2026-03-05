import { Request , Response } from "express";
import { pool } from "../config/db";

export const deletetask = async(req : Request , res : Response)=>{
  const {id} = req.params;
  try {
    await pool.query(`DELETE FROM tasks WHERE task_id=$1` , [id])
    res.json({messege : "task delted"})
  } catch (err) {
    console.log("erroe when deleting" , err)
    res.status(400).send("bad request")
  }
}