import mongoose from "mongoose";


const headsetSchema = new mongoose.Schema({

name: {
    type: String,
    required: true
},

quantity: {
    type: Number,
    required: true
},



});

const Headset = mongoose.model("Headset", headsetSchema);

export default Headset;