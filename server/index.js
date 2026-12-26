

import 'dotenv/config';
import mongoose from 'mongoose';
import express from 'express' ;
import bcrypt from 'bcryptjs';
import User from './models/User.js';

const app = express();
app.use(express.json());
app.get('/' , (req,res)=> { res.send('IssueDesk API is running')});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email , password } = req.body;

  if (!password || password.length < 8) {        
    return res.status(400).json({ message: 'Password must be at least 8 characters' });
  }                                                
    const hiddenPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hiddenPassword });
    res.status(201).json({ id: user._id, name: user.name, email: user.email });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MONGOdb is Connected'))
  .catch((error) => console.log('Error:', error.message));

app.listen(5000, ()=> console.log('Server is running')); 