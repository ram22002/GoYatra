const dns = require("dns");
const mongoose = require("mongoose");

const connect = () => {
  if (process.env.MONGO_URL?.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  return mongoose
    .connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 10000,
    })
    .then(() => console.log("MongoDB Connected..."))
    .catch((err) => console.error("Could not connect to MongoDB:", err.message));
};

module.exports = connect;
