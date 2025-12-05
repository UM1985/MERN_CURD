const express = require('express');
const app = express();
const dotenv = require('dotenv');

dotenv.config()
const port = process.env.PORT ||3000;  

app.use(express.json());



require("./config/db")()
app.use(express.urlencoded())
app.use(express.json())

const cors = require("cors");
app.use(cors());
app.get("/", (req, res) => {
  res.send("API is working properly");
});

const taskRoute = require('./routes/taskRoute')

app.use('/api/task',taskRoute)





app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 
