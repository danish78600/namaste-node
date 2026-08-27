const express=require("express")

//creating a web server
const app=express()

app.use((req,res)=>{
    res.send('Hello from express server')
})
 
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})