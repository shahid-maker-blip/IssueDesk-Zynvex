

import 'dotenv/config';
import mongoose from 'mongoose';
import express from 'express' ;

const app = express();
app.get('/' , (req,res)=> { res.send('IssueDesk API is running')});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MONGOdb is Connected'))
  .catch((error) => console.log('Error:', error.message));

app.listen(5000, ()=> console.log('Server is running')); 