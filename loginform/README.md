// app.js back end code create separate folder

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// User model
const UserSchema = new mongoose.Schema({
firstName: {
type: String,
required: true,
},
lastName: {
type: String,
required: true,

},
email: {
type: String,
required: true,
unique: true,
},
gender: {
type: String,
enum: ['male', 'female'],
required: true,
},
password: {
type: String,
required: true,
},
});

const User = mongoose.model('User', UserSchema);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/users',{
//useNewUrlParser: true,
//useUnifiedTopology: true,
});

mongoose.connection.on('error', (err) => {
console.error('MongoDB connection error:', err);
});

mongoose.connection.once('open', () => {
console.log('Connected to MongoDB');
});

const app = express();
app.use(cors());
app.use(express.json());

// User routes
app.post('/user', async (req, res) => {
try {
// Check if the email already exists
const existingUser = await User.findOne({ email: req.body.email });

    if (existingUser) {
      // If the email is already present, send an alert and return an error response
      return res.status(400).json({ error: 'User with this email already existsss' });
    }

    // If the email is not present, create the new user
    const user = await User.create(req.body);
    res.status(201).json(user); // Use status 201 for resource creation

} catch (err) {
res.status(400).json({ error: err.message });
}
});

// Fetch all users route
app.get('/users', async (req, res) => {
try {
const users = await User.find();
res.json(users);
} catch (err) {
res.status(500).json({ error: err.message });
}
});

// Login route
app.post('/login', async (req, res) => {
const { email, password } = req.body;

const user = await User.findOne({ email });

if (!user) {
return res.status(401).json({ message: 'Invalid email' });
}

if (password !== user.password) {
return res.status(401).json({ message: 'Invalid password' });
}

res.json({ success: true });
});

app.listen(5005,() => {
console.log('Server is listening on port 5005');

});

//front end side code for the Login Page //
//LoginMERN.js

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginMERN = () => {
const navigate = useNavigate();

const [formData, setFormData] = useState({
email: '',
password: '',
});

const [error, setError] = useState('');

const handleChange = (e) => {
const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

};

const handleSubmit = async (e) => {
e.preventDefault();//this will help to clear the prvious form fields.

    try {
      console.log('Form Data:', formData); // Log the form data
      // Send login data to backend
      const response = await axios.post('http://localhost:5005/login', formData);

      if (response.data.success) {
        // Successful login
        // Show alert on successful login
        alert('Login successful!');

        // Redirect to dashboard or any other desired page
        navigate('/GetReg');
      } else {
        // Unsuccessful login
        setError(response.data.error);
      }
    } catch (err) {
        console.error('Error:', err.response.data); // Log the error response details

        if (err.response.data.message) {
          // Show the specific error message from the server in the alert
          alert(err.response.data.message);
        } else {
          // If no specific message, show a generic error message
          alert('An error occurred');
        }
      }
    }

return (
<div>
<h1>Login</h1>
<form onSubmit={handleSubmit}>
<div>
<label htmlFor="email">Email</label>
<input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
</div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

{/_ <input type="number" inputMode='numeric' pattern='[0-9]_' /> _/}
{/_ {error && <p style={{ color: 'red' }}>{error}</p>} \*/}

        <button type="submit">Login</button>
        <Link to='/Register'>Register Now</Link>

      </form>
    </div>

);
};

export default LoginMERN;

//front side code for the Register Page

// //Register Page

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const FormMERN = () => {
const navigate = useNavigate();

const [formData, setFormData] = useState({
firstName: '',
lastName: '',
email: '',
gender: '',
password: '',
});

const handleChange = (e) => {
const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

};

const handleSubmit = async (e) => {
e.preventDefault();

    try {
      console.log('Form Data:', formData); // Log the form data
      // Send formData to backend
      await axios.post('http://localhost:5005/users', formData);

      // Redirect on successfully register it will rdirecting the below page
      navigate('/'); // / this will redirect to the Landing page here loginpage
    } catch (err) {
      console.error('Error:', err.response.data); // Log the error response details

      // Show an alert with the error message
      window.alert(`Error: ${err.response.data.error}`);
    }

};

return (
<div>
<h1>React Register Page</h1>
<form onSubmit={handleSubmit}>
<div>
<label htmlFor="firstName">First Name</label>
<input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
</div>

        <div>
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Gender</label>
          <input
            type="radio"
            id="male"
            name="gender"
            value="male"
            checked={formData.gender === "male"}
            onChange={handleChange}
          />
          <label htmlFor="male">Male</label>
          <input
            type="radio"
            id="female"
            name="gender"
            value="female"
            checked={formData.gender === "female"}
            onChange={handleChange}
          />
          <label htmlFor="female">Female</label>
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>


        <button type="submit">Submit</button>
        <Link to='/'>Login Now</Link>
      </form>
    </div>

);
};

export default FormMERN;

//getting All user details Page

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FormDataMERN = () => {
const [users, setUsers] = useState([]);

useEffect(() => {
const fetchUsers = async () => {
try {
const response = await axios.get('http://localhost:5005/users');
setUsers(response.data);
} catch (error) {
console.error('Error fetching user data:', error);
}
};

    fetchUsers();

}, []); // Run this effect only once on component mount

return (
<div>
<h2>User List</h2>
<ul>
{users.map((user) => (
<li key={user._id}>
<p>First Name: {user.firstName}</p>
<p>Last Name: {user.lastName}</p>
<p>Email: {user.email}</p>
<p>Gender: {user.gender}</p>
{/_ <p>Password: {user.password}</p> _/}

          </li>
        ))}
      </ul>
    </div>

);
};

export default FormDataMERN;

In the App.js Front Side You Need to call As follwoes

      <Router>
        <Routes>
          <Route path="/" element={<LoginMERN />} />
          <Route path="/Register" element={<FormMERN />} />
          <Route path="/GetReg" element={<FormDataMERN />} />

        </Routes>






      </Router>
