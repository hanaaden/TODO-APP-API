import express from "express";
import dotenv from 'dotenv';
dotenv.config();
import AddTask from "./routes/addTask.router"
import GetAllTasks from "./routes/getAllTask.router"
import DeleteTask from "./routes/deleteTask.router"
import UpdateTask from "./routes/updateTask.router"

import {  connectToDatabase } from "./config/db";

console.log(" DB url loaded?", process.env.DATABASE_URL ? "yes" : "no");


const app = express();
const cors = require('cors')


const corsOptions = {
      origin : "https://pern-todo-app-one.vercel.app",
      methods:  ['GET' , 'DELETE' , 'PUT' , 'POST'],
      credentials: true
}

app.use(cors(corsOptions))


const PORT = 3131;

connectToDatabase();

app.use(express.json())


app.get('/', (req, res) => {
  res.send('Home Page');
});

app.use("/" , AddTask)
app.use("/" , GetAllTasks)
app.use("/" , DeleteTask)
app.use("/" , UpdateTask )
app.listen(PORT, () => {
  console.log(`App is listening at port` , PORT);
});