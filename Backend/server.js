const express=require('express');
const app=express();
const {authuser,authorization}=require("./utils/auth")
app.use(express.json());
app.use(authuser);
const studentRouter=require('./router/student');
const adminRouter=require('./router/admin');
const commonRouter=require('./router/commonApi');

app.use('/student',studentRouter);
app.use('/admin',adminRouter);
app.use('/common',commonRouter);

app.listen(4000,'localhost',()=>{
    console.log('server is started');
})


