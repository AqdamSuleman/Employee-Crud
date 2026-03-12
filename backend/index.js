const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

app.use(express.static("public"));

const PORT = process.env.PORT || 5050;

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>{
    console.log(err);
    process.exit(1);
});

// Employee Schema
const employeeSchema = new mongoose.Schema({

    employeeId:{
        type:String,
        unique:true
    },

    fullName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    phoneNumber:{
        type:String,
        required:true
    },

    department:{
        type:String,
        required:true
    },

    designation:{
        type:String,
        required:true
    },

    salary:{
        type:Number,
        required:true,
        min:0
    },

    dateOfJoining:{
        type:Date,
        required:true
    },

    employmentType:{
        type:String,
        enum:["Full-time","Part-time","Contract"],
        required:true
    },

    status:{
        type:String,
        enum:["Active","Inactive"],
        default:"Active"
    }

},{timestamps:true})

const Employee = mongoose.model("Employee",employeeSchema);



// Create Employee
app.post("/employees",async(req,res)=>{
try{

const employee = new Employee(req.body);

await employee.save();

res.status(201).json(employee);

}catch(error){

res.status(400).json({message:error.message})

}
})




// Get All Employees
app.get("/employees",async(req,res)=>{
try{

const employees = await Employee.find();

res.status(200).json(employees);

}catch(error){

res.status(500).json({message:error.message})

}
})




// Get Employee by ID
app.get("/employees/:id",async(req,res)=>{
try{

const employee = await Employee.findById(req.params.id);

if(!employee){

return res.status(404).json({message:"Employee not found"})

}

res.json(employee)

}catch(error){

res.status(500).json({message:error.message})

}
})




// Update Employee
app.put("/employees/:id",async(req,res)=>{
try{

const employee = await Employee.findByIdAndUpdate(

req.params.id,
req.body,
{new:true}

);

if(!employee){

return res.status(404).json({message:"Employee not found"})

}

res.json(employee)

}catch(error){

res.status(500).json({message:error.message})

}
})




// Delete Employee
app.delete("/employees/:id",async(req,res)=>{
try{

const employee = await Employee.findByIdAndDelete(req.params.id);

if(!employee){

return res.status(404).json({message:"Employee not found"})

}

res.json({message:"Employee deleted successfully"})

}catch(error){

res.status(500).json({message:error.message})

}
})




// Search Employee
app.get("/employees/search",async(req,res)=>{
try{

const name = req.query.name;
const department = req.query.department;

const employees = await Employee.find({

$or:[
{fullName:{$regex:name,$options:"i"}},
{department:{$regex:department,$options:"i"}}
]

})

res.json(employees)

}catch(error){

res.status(500).json({message:error.message})

}
})



// Start Server
app.listen(PORT,()=>{

console.log(`Server running on port ${PORT}`)

})