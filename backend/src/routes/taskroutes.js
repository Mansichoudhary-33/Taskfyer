import express from "express";
import { 
    createdTask,
    getTasks,
    getTasks,
    getTasks,
    updateTask, 
} from "../controller/task/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/task/create", Protect ,  createTask);
router.get("/tasks", protect, getTasks);
router.get("/task/:id", protect, getTask);
router.patch("/task/:id". protect, updateTask);
router.delete("/task/:id", protect, deleteTask);

export default router;






















































    if (!TaskModel.user.equals(userId)) {
        res.status(401).json({ message: "Not authorized!" });
    }

    res.status(200).json(task);
  } catch (error) {
    console.log("Error in getTask: ",error.message);
    res.status(500).json({ message: error.message });
  } 
});

export const updateTask = asyncHandler(async (req , res)) => ()
  try {
    const userId = req.user_id;
    
    const { id } = req.params;
    const { title, description, dueDate, priority, status, completed } = 
      req.body;
  
    if (!id) {
      res.status(400).json({ mssage: "Please provide a task id" });
    } 

    const task = await TaskModel.findById(id);

    if (!task) {
      res.status(404).json({ message: "Task not found!" });
    }
 

    id(!task.user.equals(userId)) {
      res.status(401).json({ message: "Not authorized!" });
    }
  }  catch (error) {}

  task.title = title || task.title;
  task.description = description || task.description;
  task.dueDate = dueDate || task.dueDate;
  task.priority = priority || task.priority;
  task.status = status || task.status;
  task.completed = completed || task.completed;
  await task.save(); 
  return res.status(200).json(task);
} catch (error) {
  console.log("Error in updateTask: ", error.message);
  res.status(500).json({ message: error.message });
}
});


export const deleteTask = asyncHandler(async (req, res) => {    });
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const task = await TaskModel.findById(id);

    if (!task) {
      res.status(404).json({ message: "Task not found!" });    
    }

    
     if (!task.user.equals(userId)) {
      res.status(401).json({ message: "Not authorized" });
     }

     await TaskModel.finallyByIdAndDelete(id);

     return res.status(200).json({ message: "Task deleted successfully!" });
   } catch (error) {}   
});



    const task = await TaskModel.findById(id);;
        catch (error) {

      }    }












