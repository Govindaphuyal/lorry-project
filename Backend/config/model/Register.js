const mongoose = require('mongoose');

const RegisterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, // Prevents duplicate email signups
    trim: true,
    lowercase: true,
    match: [/^\s*[\w\-\.]+@([\w\-]+\.)+[\w\-]{2,4}\s*$/, 'Please fill a valid email address']
  },
 phone: {
  type: Number,
  required: [true, 'Phone number is required'],
  min: [1000000000, 'Phone number must be 10 digits'],
  max: [9999999999, 'Phone number must be 10 digits']
},
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});



module.exports = mongoose.model('Register', RegisterSchema);