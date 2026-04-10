require("dotenv").config();
const app = require("./src/app");
const ConnectDB = require("./src/db/db");

ConnectDB();

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
