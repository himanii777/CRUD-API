import express from "express";
import mongoose from "mongoose";
import Product from "./models/product.model.js";
import productRouter from "./routes/products.route.js"

const app = express();
const PORT = 3000;



//middleware
app.use(express.json());
/*if u want url encoded form:
app.use(express.urlencoded({extended: false}))
*/

//routes
app.use('/api/products', productRouter);

app.get("/", (req, res) => {
  res.sendStatus(200);
});


mongoose
  .connect(
    "mongodb+srv://Himani:Himani@crud.rqth0hp.mongodb.net/CRUD-API?retryWrites=true&w=majority&appName=CRUD"
  )
  .then(() => {
    console.log("Connected to the database");
  })
  .catch(() => {
    console.log("Connection Failed!!");
  });

/*
Initially was:
mongodb+srv://Himani:<db_password>@crud.rqth0hp.mongodb.net/?retryWrites=true&w=majority&appName=CRUD
add password and a name=> CRUD-API
*/

app.listen(PORT, () => {
  console.log(`The server has started in http://localhost:${PORT}/`);
});
