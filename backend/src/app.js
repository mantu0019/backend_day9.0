const express = require("express");
const cardModel=require("./model/models")
const app  = express()
const cors = require("cors")
const path = require("path")

app.use(express.json())
app.use(cors())
app.use(express.static("./public")) 
app.get("/",(req,res)=>{
    res.send("hello")
})


// post

app.post("/api/card",async (req,res)=>{
    const {name,age,gender,city,profession,img} =req.body;
    const card = await cardModel.create({name,age,gender,city,profession,img})
     res.status(201).json({
        message:"Card created successfully",
        card
     })
})


 //get


app.get("/api/card", async(req,res)=>{
   
   const card =  await cardModel.find()
   res.status(200).json({
    message:"your data fatched successfully",
    card
   })

})



app.delete("/api/card/:id",async (req,res)=>{
    const id = req.params.id;
     await cardModel.findByIdAndDelete(id)
     res.status(200).json({
        message:"your card has been deleted"
     })
})


app.patch("/api/card/:id",async(req,res)=>{
    const id = req.params.id;
    const {name,age,gender,city,profession,img} = req.body
     await cardModel.findByIdAndUpdate(id,{name,age,gender,city,profession,img})

    res.status(200).json({
    message:"your card updated"
    
  })
})




app.use("*name",(req,res)=>{
   res.sendFile(path.join(__dirname,"..","/public/index.html"))
})







module.exports = app

