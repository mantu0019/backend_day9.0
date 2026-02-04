const mongoose = require("mongoose")

 const cardSchema = new mongoose.Schema({
    name:String,
    age:Number,
    gender:String,
    city:String,
    profession:String,
    img:String

 })


const cardModel = mongoose.model("cards",cardSchema)

module.exports = cardModel;