import express from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
const app = express()
const PORT = '3000'
let users = []; //Array ฐานข้อมูลจำลอง
let nextId = 1; //ให้ค่าเริ่มต้นของ id = 1

app.use(bodyParser.json())
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.get('/users', (req, res) => {
  res.json(users);
});

// app.post('/users',(req,res)=>{
//  const Data = req.body
//  const newUser = {
//     firstname : Data.firstname,
//     lastname : Data.lastname,
//     age : Data.age
//  }
//  users.push(newUser)
//  res.status(201).json({messege : 'User created succesfully',users:newUser})
// });

app.post('/signup', (req, res) => {
  const { username,
    password,
    email } = req.body;
  if (!username || !password || !email) {
    return res.status(400).json({
      message: 'All fileds are required'
    });
  }
  const newUser = {
    id: nextId++, username, password, email
  };
  users.push(newUser)
  res.status(200).json({ messege: 'User Signup succesfully' })
});

app.put('/users/:id', (req, res) => {
  const userId = Number(req.params.id);
  const userIndex = users.findIndex(
    user => user.id === userId
  );

  // ตรวจสอบว่าพบผู้ใช้หรือไม่
  if (userIndex === -1) {
    return res.status(404).json({
      message: 'User not found'
    });
  }

  // อัปเดตเฉพาะข้อมูลที่ส่งมา
  users[userIndex] = {
    id: users[userIndex].id,
    username: req.body.username || users[userIndex].username,
    password: req.body.password || users[userIndex].password,
    email: req.body.email || users[userIndex].email,
  };

  res.status(200).json({
    message: 'User updated successfully',
    user: users[userIndex]
  });
});

app.patch('/users/:id', (req, res) => {
  const userId = Number(req.params.id);
  const data = req.body;

  // ค้นหาตำแหน่งของผู้ใช้ใน Array
  const userIndex = users.findIndex(
    user => user.id === userId
  );

  // ตรวจสอบว่าพบผู้ใช้หรือไม่
  if (userIndex === -1) {
    return res.status(404).json({
      message: 'User not found'
    });
  }

  // อัปเดตเฉพาะ Field ที่ส่งมา
  if (data.username !== undefined) {
    users[userIndex].username = data.username;
  }

  if (data.password !== undefined) {
    users[userIndex].password = data.password;
  }

  if (data.email !== undefined) {
    users[userIndex].email = data.email;
  }

  // ส่งผลลัพธ์กลับไปยัง Client
  res.status(200).json({
    message: 'User updated successfully',
    user: users[userIndex]
  });
});
app.delete('/users/:id', (req, res) => {
  const deletedIndex = users.findIndex(
    user => user.id === Number(req.params.id)
  )

  if (deletedIndex !== -1) {
    const deletedUser = users.splice(deletedIndex, 1)[0]

    res.json({
      message: 'User deleted successfully',
      user: deletedUser
    })
  } else {
    res.status(404).json({
      error: 'User not found'
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
});