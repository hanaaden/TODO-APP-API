import { Request , Response } from "express";
import { pool } from "../config/db";

export const AddTask = async (req : Request , res:Response)=>{
    const {task , description} = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO tasks(task_name,task_description) VALUES('${task}' , '${description}')
            RETURNING *`
        )
        res.status(200).json(
          {
              messege : "task added",
            data : result.rows[0]
          }
        )
    } catch (err) {
        res.status(400).send("bad request")
        console.log("400 bad request try again" , err)
    }
}