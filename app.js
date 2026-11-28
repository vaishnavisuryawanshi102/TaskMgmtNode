const express = require('express')
const colors = require('colors')
require('dotenv').config()





const app = express()
const port = process.env.PORT  || 5010
console.log(port)

console.log("This is Hello".red)
console.log(colors.bgCyan("This is Hello"))
console.log("This is Hello".rainbow)
console.log(colors.italic("This is Hello"))


app.get('/',(req,res)=>{
    res.send({msg:"Server sends this data"})
})
app.post('/createTask', (req, res)=>{

})
//http://localhost:5010/createTask
app.get('/getAllTask',(req, res)=>{

})
//http://localhost:5010/getAllTask
app.get('/getTaskById/:ID',(req,res)=>{

})
//http://localhost:5010/getTaskById
app.delete('/deleteeTask/:ID',(req,res)=>{

})
app.put('/updateTask/:ID',(req,res)=>{

})
app.patch('/updateStatus/:ID',(req,res)=>{

})


app.get('/about',(req,res)=>{
    const aboutUs = "This is data of about us page "
    res.json({msg:aboutUs})
})



app.listen(port,()=>{
    console.log(`server started on http://localhost:${port}`)
})