import express from 'express';
import mongoose from 'mongoose';

const app = express();
const PORT= 3000;

app.get("/", (req, res)=>{
    res.sendStatus(200)
})

app.listen(PORT, ()=>{
    console.log(`The server has started in https://localhost:${PORT}`)
})

mongoose.connect("mongodb+srv://Himani:Himani@crud.rqth0hp.mongodb.net/CRUD-API?retryWrites=true&w=majority&appName=CRUD").then(()=>{
    console.log("Connected to the database");
}).catch(()=>{
    console.log("Connection Failed!!");
});

/*
Initially was:
mongodb+srv://Himani:<db_password>@crud.rqth0hp.mongodb.net/?retryWrites=true&w=majority&appName=CRUD
add password and a name=> CRUD-API
*/