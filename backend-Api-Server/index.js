const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const productRoutes = require("./routes/productRoutes")
const app = express();
app.use(cors());
app.use(express.json());

const port = 5000;

mongoose.connect("mongodb://127.0.0.1:27017/EMC").then(function () {
    console.log("DB CONNECTED SUCCESSFULLY")
})

const cartRoute = require("./routes/cartRoutes");

app.use("/cart", cartRoute);

const paymentRoutes = require("./routes/paymentRoutes");

app.use("/payment", paymentRoutes);

app.use("/products", productRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(port, () => {
    console.log(`Server started on :http://localhost:${port}`)
})