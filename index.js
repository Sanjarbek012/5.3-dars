const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/authors", require("./routes/authors"));
app.use("/books", require("./routes/books"));
app.use("/members", require("./routes/members"));
app.use("/orders", require("./routes/orders"));

app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishlamoqda ✅`);
});