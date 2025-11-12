const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
const arr=[];

app.post('/register',(req,res)=>{
    const {name,email,password}=req.body
    arr.push({name,email,password})
if(!name || !email || !password){
    res.status(404).json({sucess:false,message:"fill all field"})
};

res.status(201).json({sucess:true,message:`register sucessfully`,alluser:arr})
console.log(`your name ${name} your email${email} your password${password}`);
});
app.get('/view',(req,res)=>{
    res.status(200).json({alluserview:arr});
})

app.listen(PORT,()=>{
    console.log("Server is running");
    
})