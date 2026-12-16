const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const app = express();
app.use(cors());
app.use(express.json());

const port = 5000;

// mongoose.connect("mongodb://127.0.0.1:27017/EMC").then(function () {
//     console.log("DB CONNECTED SUCCESSFULLY")
// })

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

app.get("/", (req, res) => {
  res.json({ status: "API is running", message: "Backend is live 🚀" });
});

require("dotenv").config();

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("DB CONNECTED SUCCESSFULLY");
  })
  .catch((err) => {
    console.log("DB CONNECTION ERROR", err);
  });

const cartRoute = require("./routes/cartRoutes");

app.use("/cart", cartRoute);

const paymentRoutes = require("./routes/paymentRoutes");

app.use("/payment", paymentRoutes);

app.use("/products", productRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(port, () => {
  console.log(`Server started on :http://localhost:${port}`);
});
