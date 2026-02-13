const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
// instruction: setup cors
app.use(cors());
// instruction: setup MongoDB Connection
async function connectToMongoDB() {
  try {
    // wait for the MongoDB to connect
    await mongoose.connect("mongodb://localhost:27017/mechanic");
    console.log("MongoDB is Connected");
  } catch (error) {
    console.log(error);
  }
}
// instruction: setup MongoDB Connection
// instruction: setup routes
connectToMongoDB();

const mechanicRouter = require("./routes/mechanic");
app.use("/mechanics", mechanicRouter);

const serviceRouter = require("./routes/service");
app.use("/services", serviceRouter);

const vehicleRouter = require("./routes/vehicle");
app.use("/vehicles", vehicleRouter);

app.get("/", (req, res) => {
  res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
