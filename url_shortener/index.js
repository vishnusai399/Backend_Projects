const express =require('express')
const  connectDB  = require('./connect')
const routeUrl=require('./routes/route')
const app=express()

PORT=8000

connectDB()

app.use(express.json())

app.use('/url',routeUrl)

app.listen(PORT,()=>{
    console.log(`server running at ${PORT}`)
})
