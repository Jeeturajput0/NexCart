const express=require("express")
const app=express()
const Port=3000;

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Hello from server")
})
app.listen(Port,()=>{
    console.log(`http://localhost:${Port}/`);
    
})