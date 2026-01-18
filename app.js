const express=require('express');
const userRouter=require('./routes/user.routes');
const app=express();
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}));
app.use(express.json());
const dotenv=require('dotenv');
dotenv.config();
const connectdb=require('./config/db');
connectdb();



app.use('/user',userRouter);
//route bna /user/test pe jaake test route ka response milega

//database connections

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});
//hm sare routes isme nhi banate
//alag alag file me banate hai jise route file kehte hai
//route file banane ke liye ek folder banate hai jise routes kehte hai
//us folder me alag alag file banate hai jise hum route file kehte hai
//fir un route file ko app.js me import karte hai
//aur use karte hai app.use() method se
//isse hum apne code ko modular bana sakte hai
//aur apne code ko easily maintain kar sakte hai