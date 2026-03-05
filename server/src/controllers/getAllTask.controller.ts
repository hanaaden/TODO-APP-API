import { Request , Response } from "express";
import { pool } from "../config/db";

export const getAllTaks = async( req : Request , res : Response)=>{
    try {
        const result = await pool.query(
            `SELECT * FROM tasks`
        );
        res.json(result.rows)
    } catch (err) {
        res.status(404)
        console.log("404 not found" , err)
    }
}