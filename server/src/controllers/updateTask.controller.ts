import { Request , Response } from "express";
import { pool } from "../config/db";

export const  UpdateTask = async(req: Request , res: Response)=>{
    const {task , description} = req.body
    const {id} = req.params

    try {
        const result = await pool.query(
            `UPDATE tasks SET task_name=$1 , task_description=$2 WHERE task_id=$3 RETURNING *`,
            [task , description , id]
        );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
        res.json(result.rows[0])
    } catch (err) {
        console.log("error while updating" , err)
        res.status(400).send("bad request")
    }
}
