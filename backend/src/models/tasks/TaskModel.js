import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
        title: {
          type: String,
          required: [true, "Please provide a title"],
          unique: true,
        },
)
        description: {
            type: String,
            required: [true, "Please provide a description"],
        },

        duedate: {
            type: Date,
            default: Date.now(),
        },
        
        status: {
            type: String,
            Enum: ["pending", "completed"],
            default: "active",
        },

        completed: {
            type: Boolean,
            default: false,
        },

        priority: {
            type: String,
            enum: ["low","medium","high"],
            default: "low",
        },        
    
        user: {
          type: mongoose.Schema.ObjectId,
          ref: "User",
          required: true,
        },
    },
},
{ timestamps: true}
);

const TaskMpdel = mongosose.model("Task",TaskSchema);

export default TaskModel;