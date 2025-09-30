import express  from "express";
import mongoose from "mongoose";

const app = express();

app.use(express.json());

const studentsSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:String,
    isMarried:Boolean
})

const Student = mongoose.model('Student',studentsSchema);

app.post('/students',(req,res) =>{
    const reqBody =req.body;

    const saveData = new Student(reqBody);
    saveData.save();
    res.json(reqBody);
})

app.listen(3000, () =>{
    mongoose.connect('mongodb://localhost:27017/uki-demo')
    .then(() =>console.log("DB connected"))
    .catch(err=>console.log(err));
    console.log("server is running on http://localhost:3000");
});