const mongoose = require("mongoose");

const uri =
  "mongodb+srv://researchgenie:Research%40123@cluster0.nrnckcn.mongodb.net/researchgenie?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Connected successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Connection failed:");
    console.error(err);
    process.exit(1);
  });