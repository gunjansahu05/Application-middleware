import express from 'express'
const app = express();

app.use((req,resp,next)=>{
    console.log(req.url);
    next();
})

app.get("/",(req,resp)=>{
    resp.send("Home page")
})

app.get("/user",(req,resp)=>{
    resp.send("user Page")
})

app.listen(3100,()=>{
    console.log("server is running on port 3200");
});