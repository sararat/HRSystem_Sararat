import express from 'express'
import bodyParser from 'body-parser'
const app = express()
const PORT = '3000'
app.use(bodyParser.json())

app.get ('/', (req,res) => {
  res.json ({
    firstname : "ศรารัตน์",
    lastname : "วรรณแจ่ม",
    age : 34
  }) ;
});

let users =[]
app.post('/users',(reg,res)=>{
 const Data = reg.body
 const newUser = {
    firstname : Data.firstname,
    lastname : Data.lastname,
    age : Data.age
 }
 users.push(newUser)
 res.status(201).json({messege : 'User created succesfully',users:newUser})
});


app.listen (PORT,()=>{
  console.log (`Server is running on http://localhost:${PORT}`)
});