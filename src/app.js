const express = require("express");

const app = express();

const connectDB= require("./config/database");

const User = require('./models/user');

app.post('/signup', async (req, res) => {
  try {
    const dummyUser = {
      firstName: 'virat',
      lastName: 'kohli',
      age: 28,
      gender: 'Male',
      email: 'virat.kohli@example.com',
      password: 'password123'
    };

    const newUser = new User(dummyUser);

    const savedUser = await newUser.save();
    res.status(201).json({
      message: 'Dummy user added successfully!',
      user: savedUser
    });

  } catch (err) {
    console.error('Error adding dummy user:', err);
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.listen(3000,()=>{
    console.log("Server is up and running")
});