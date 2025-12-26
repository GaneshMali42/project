const express =require("express");
const router=express.Router();
const crypto=require('crypto-js');
const jwt=require('jsonwebtoken')
const app=express();


const pool=require("../db/pool");
const result=require("../utils/result");
const config=require("../utils/config");

router.post("/register-to-course",(req,res)=>{
    const {name,email,course_id ,mobile_no } =req.body;
    const sql="SELECT * FROM users WHERE email=?";
    pool.query(sql,[email],(error,data)=>{
        if(error){
            return res.send(result.createResult(error));
        }
        else if(data.length==0){
            const password="sunbeam";
            const hashedpassword =crypto.SHA256(password).toString();
            const role="student";
            const userSql=`INSERT INTO users(email,password,role) VALUES(?,?,?)`;
            pool.query(userSql,[email,hashedpassword,role],(error,data)=>{
                if(error){
                    return res.send(result.createResult(error));
                }
                const usql=`INSERT INTO student(name,email,course_Id,mobile_no)VALUES(?,?,?,?)`;
                pool.query(sql,[name,email,course_id ,mobile_no ],(error,data)=>{
                    if(error){
                        return res.send(result.createResult(error));
                    }
                    res.send(result.createResult(null,data));
                })
            })
        }
        else{
            const sql=`INSERT INTO student(name,email,course_Id,mobile_no)VALUES(?,?,?,?)`;
            pool.query(sql,[name,email,course_id,mobile_no ],(error,data)=>{
                if(error){
                    return res.send(result.createResult(error));
                }
                res.send(result.createResult(null,data));
            })
        }
    })
})


router.put("/change-password",(req,res)=>{
    const {newpassword,confirmpassword}=req.body;
    const email=req.headers.email;
    if(newpassword!=confirmpassword){
        return res.send(result.createResult("Password is not match"));
    }
    const hashedpassword=crypto.SHA256(password).toString();
    const sql=`UPDATE users SET password=? WHERE email=?`;
    pool.query(sql,[hashedpassword,email],(error,data)=>{
        if(error){
            return res.send(result.createResult(error));
        }
        else if(data.affectedRows==0){
            return res.send(result.createResult("Invalid candintial"));
        }
        res.send(result.createResult(null,data));
    })
})

router.get("/my-courses",(req,res)=>{
    const email=req.headers.email;
    const sql=`SELECT c.course_name 
       FROM courses c
       INNER JOIN student s ON s.course_id  =c.course_id 
       WHERE s.email=?`;
    pool.query(sql,[email],(error,data)=>{
        if(error){
            return res.send(result.createResult(error));
        }
        else if(data.length==0){
            return res.send(result.createResult("No courses are available"));
        }
        res.send(result.createResult(null,data));
    })
})

router.get("/my-coursewith-videos",(req,res)=>{
    const email=req.headers.email;
    const sql=`
        SELECT 
            c.course_id,
            c.course_name,
            v.video_id,
            v.title,
            v.youtube_url
        FROM student s
        INNER JOIN courses c ON s.course_id = c.course_id
        INNER JOIN videos v ON c.course_id = v.course_id
        WHERE s.email = ?
    `;
    pool.query(sql,[email],(error,data)=>{
        if(error){
            return res.send(result.createResult(error));
        }
        res.send(result.createResult(null,data));
    })
})


module.exports=router;

