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
      email: 'virat.k',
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


app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Fetch all users
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


app.patch('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // ❌ Fields not allowed to be updated
    const restrictedFields = ['firstName', 'lastName', 'emailId', 'password'];

    // 🧠 Remove restricted fields from the update payload
    restrictedFields.forEach(field => delete updates[field]);

    // 🧩 Proceed with the update
    const updatedUser = await User.findByIdAndUpdate(id, updates, {
      new: true,          // Return updated document
      runValidators: true // Run schema validation
    });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json({
      message: 'User updated successfully!',
      user: updatedUser
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


app.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json({ message: 'User deleted successfully!' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});




app.listen(3000,()=>{
    console.log("Server is up and running")
});