const mongoose = require("mongoose")

 
function connectToDb(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connect To Database")
    }).catch((err)=>{
        console.log("some error",err)
    })
}


module.exports = connectToDb