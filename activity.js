import express from "express";
import fs from "fs"

const app = express();

app.use(express.json());



app.get('/Books', (req, res) => {
    console.log('Get Students List...');
    res.setHeader('Content-Type', 'application/json');
    
    const data =fs.readFileSync('book.json',{encoding:'utf8',flag:'r'});
    const responseData =JSON.parse(data);
    res.json(responseData);
});

app.get("/Books/:id",(req,res)=>{
    const id= parseInt(req.params.id);
 
    console.log(`get book with id : ${id}`);

    const data =fs.readFileSync('book.json',{encoding:'utf8',flag:'r'});
    const responseData =JSON.parse(data);

    const filtereData = responseData.filter((item)=> {
        if (item.id === id){
            return item;
        }
    }
)
res.json(filtereData);
})

app.post("/Books/:id",(req,res)=>{
    const reqbody=req.body
    console.log(reqbody)
    const data=fs.readFileSync('book.json',{encoding:"utf8" , falg:"r"});
    const responseData =JSON.parse(data);
    responseData.push(reqbody)
    fs.writeFileSync("book.json",JSON.stringify(responseData));
    res.send(reqbody)
})
app.put ("/Books/:id",(req,res)=>{
const reqId = parseInt(req.params.id);
const reqBody = req.body;

const data =fs.readFileSync('book.json');
const responseData =JSON.parse(data);

let filtereData =responseData.filter((item)=>{
    if (item.id== reqId) {
        return item;
    }
})
filtereData = {...filtereData[0], ...reqBody};
// Find Index
const index = responseData.findIndex((item) => item.id=== reqId);

responseData[index] = filtereData;

fs.writeFileSync('book.json',JSON.stringify(responseData));
res.send(reqBody)
})








app.delete("/Books/:id",(req,res)=>{
    const id= parseInt(req.params.id);

    const data = fs.readFileSync('book.json');
    const responseData = JSON.parse(data);
    const index =responseData.findIndex((item)=> item.id ===id);

    responseData.splice(index, 1);
    fs.writeFileSync('book.json',JSON.stringify(responseData));
res.send({
    message:"book deleted"
})
})


app.listen(3001, () => {
    console.log('Server is running on http://localhost:3001');
  });
