import express from 'express';
import mongoose from 'mongoose';
import Product from './models/product.model.js'

const app = express();
const PORT= 3000;

app.use(express.json())

app.get("/", (req, res)=>{
    res.sendStatus(200)
})

app.post("/api/products", async(req, res)=>{

    try{
        const product = await Product.create(req.body);
        res.sendStatus(200).json(product);
    }
    catch(error){
        res.sendStatus(500).json({message: error.message});

    }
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



app.listen(PORT, ()=>{
    console.log(`The server has started in https://localhost:${PORT}`)
})