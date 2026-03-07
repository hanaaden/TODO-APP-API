import { useEffect, useState } from "react"
import axios from "axios"
import { FiTrash2 , FiEdit } from "react-icons/fi"
function Tasks() {
    type Task = {
        task_id : number
  task_name: string
  task_description: string
}

    const [tasks , setTasks] = useState<Task[]>([])
    const [taskName , setTaskName] = useState("")
    const [taskDescription , setTaskDescription] = useState("")

    const [editingTaskId , setEditingTaskId] = useState<number | null>(null)
    const [ editingTaskName , setEditingTaskName] = useState("")
    const [editingTaskDescription , setEditingTaskDescription] = useState("")

    const startEdit = (task :Task)=>{
        setEditingTaskId(task.task_id),
        setEditingTaskName(task.task_name),
        setEditingTaskDescription(task.task_description)
    }

    const fetchData = async()=>{
        const response = await axios.get("https://pern-todo-app-lmbs.onrender.com/getalltasks")
        const res = response.data
      setTasks(res)

    }

    const deleteTask = async(id:number)=>{
      try {
        await axios.delete(`https://pern-todo-app-lmbs.onrender.com/deletetask/${id}`)

        setTasks((prev) => prev.filter((task) => task.task_id !== id) )
      } catch (err) {
        console.log( "error while fetching",err)
      }
    }

    const addTask = async()=>{
        if(!taskName || !taskDescription) return

        try {
            const response =await axios.post("https://pern-todo-app-lmbs.onrender.com/addtask", {
             task : taskName,
             description : taskDescription
            })
                const newTask = {
      task_id: response.data.task_id,
      task_name: response.data.task,
      task_description: response.data.description
    }
               setTasks((prev)=>[...prev, newTask])
        setTaskName("")
        setTaskDescription("")
        
            
        } catch (err) {
         console.log("error happenned" , err)   
        }
    }

    const UpdateTask = async()=>{
        if (editingTaskId=== null || !editingTaskName || !editingTaskDescription ) return

        try {
            const response = await axios.put(`https://pern-todo-app-lmbs.onrender.com/updatetask/${editingTaskId}`,{
                task: editingTaskName,
                description : editingTaskDescription
             
            })
            setTasks((prev)=>
            prev.map((t)=>(
                t.task_id === editingTaskId ? response.data : t
            ))
            )
              setEditingTaskId(null);
    setEditingTaskName("");
    setEditingTaskDescription("");
        } catch (err) {
            console.log("error happened updating" , err)
        }
    }
    useEffect(()=>{
 fetchData()
    },[])
  return (
<>
    <div className="mb-12 px-4">
<h1 className="text-red-400 font-bold pt-12 text-center">TODO APP</h1>

<div className="flex justify-center items-center -mt-24  h-screen">
<div className="bg-red-300 rounded-xl  p-6 w-full max-w-md">
<input
  type="text"
  className="w-full bg-red-500 text-white mb-12 p-2 rounded-xl h-12"
  placeholder="enter text"
  value={editingTaskId ? editingTaskName : taskName}
  onChange={e =>
    editingTaskId
      ? setEditingTaskName(e.target.value)
      : setTaskName(e.target.value)
  }
/>

<textarea
  className="w-full bg-red-500 text-white mb-12 p-2 rounded-xl"
  cols={32}
  rows={6}
  value={editingTaskId ? editingTaskDescription : taskDescription}
  onChange={e =>
    editingTaskId
      ? setEditingTaskDescription(e.target.value)
      : setTaskDescription(e.target.value)
  }
/>
<div>
    {editingTaskId ?(
        <button className="text-white font-bold p-2 bg-red-700 w-full" onClick={UpdateTask}>Update</button>
    ):  
    (
        <button className="text-white font-bold p-2 bg-red-700 w-full" onClick={addTask}>ENTER</button>
    )

    }
</div>
</div>
    </div>

    <h1 className="text-center font-bold text-red-600 -mt-24">your tasks</h1>
{
  tasks.map((task) => (
    <div className="bg-red-300 mt-6 p-4 rounded-xl w-full max-w-md mx-auto" key={task.task_id}>
   <div className="flex justify-between">
      <div>
         <h2 className="font-bold text-lg">{task.task_name}</h2>
      <p className="text-gray-700">{task.task_description}</p>
     </div>
      <div className="flex">
        <button className="bg-red-400 p-2" onClick={ ()=>{deleteTask(task.task_id)}}>
          <FiTrash2 size={20} color="white" />
      </button>
      <button
  className="bg-blue-400 p-2 rounded ml-2"
  onClick={() => startEdit(task)}
>
   <FiEdit size={20} color="white" />
</button>
    </div>
    </div>
      </div>
  ))
}
    </div>

    
</>
  )
}

export default Tasks
