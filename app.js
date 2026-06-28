import express from "express";
import  {Server} from "socket.io";
import {createServer} from "http"
import cors from "cors";
const port =3000;
const app=express();


const server=new createServer(app);
const io=new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    }
});



app.use(cors({
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    }}))


app.get("/",(req,res)=>{
   res.send("Hello wold");
    
})


io.on("connection",(socket)=>{
    console.log("User connected",socket.id);


    socket.on("message",(data)=>{
    socket.emit("recieve-message",data)
    })
    socket.on("disconnect",()=>{
        console.log("user disconnect");
        
    })    
    
})



server.listen(port,()=>{
    console.log(`Server is listen on  ${port}`);
    
})