const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Contact= require("./Contact");

const app = express();
connectDB();
app.use(cors());

app.use(express.json());

//Create Contact
app.post("/api/contacts", async(req, res) =>{
    const contact = await Contact.Create(req.body);
    res.send(contact);

});

//get all  contacts
app.get("/api/contacts",async(req, res) =>{
    const contacts = await Contact.find();
    res.send(contacts);
});

//Update Contact
app.put("/api/contacts/:id", async(req, res) =>{
    const contact = await Contact.findByIdAndUpdate(req.prams.id, req.body,{new: true,});
    res.send(contact);
});

//Delete Contact
app.delete("/api/contacts/:id", async(req, res) =>{
    await Contact.findByIdAndDelete(req.prams.id);
    res.send({message:"Deleted"});
});

app.listen(5000,()=>console.log("Server running on port 5000"));