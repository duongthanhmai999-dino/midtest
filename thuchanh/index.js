import express from "express";
import mongoose from 'mongoose';
import dotenv from "dotenv";
import usersRouter from './router/users.router.js';
import postRouter from './router/post.router.js';    


dotenv.config({path:"./env/.env"});
const app = express();
app.use(express.json());
app.use('/submit', usersRouter);
app.use('/post', postRouter); 
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('connect to mongodb success');
}).catch((err)=> {
    console.log(err, 'connect to mongodb failed')
});
app.get('/',(req, res)=> { 
 res.send('Hello World')
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
}); 