import express from "express";
import dotenv from 'dotenv';
dotenv.config();
import AddTask from "../src/routes/addTask.router"
import GetAllTasks from "../src/routes/getAllTask.router"

import {  connectToDatabase } from "./config/db";

console.log(" DB url loaded?", process.env.DATABASE_URL ? "yes" : "no");


const app = express();


const PORT = 3131;

connectToDatabase();

app.use(express.json())


app.get('/', (req, res) => {
  res.send('Home Page');
});

app.use("/" , AddTask)
app.use("/" , GetAllTasks)

app.listen(PORT, () => {
  console.log(`App is listening at port` , PORT);
});