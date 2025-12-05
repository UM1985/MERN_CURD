const { Schema, model } = require("mongoose");

const taskSchema = new Schema({
    category :{
        type:String,
        trim :true,
        require:[true,"category required"]
    },
    title :{
        type:String,
        trim :true,
        require:[true,"category required"]
    }
})

const Task = model("Task",taskSchema);
module.exports = Task