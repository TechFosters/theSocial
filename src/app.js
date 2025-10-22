 import express from 'express'

 const app = express()

 app.use('/', (req, res)=>{
    res.send('Hello from the server!')
 })

 const PORT = process.env.port || 5000
 app.listen(PORT, ()=>{
    console.log(`🚀Server is up and running on: `, PORT)
 })