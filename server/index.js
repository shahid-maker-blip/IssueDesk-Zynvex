import express from 'express' ;
const app = express();
app.get('/' , (req,res)=> { res.send('IssueDesk API is running')});
app.listen(5000, ()=> console.log('Server is running')); 