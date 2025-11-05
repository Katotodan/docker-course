import express from 'express';
import dotenv from 'dotenv';
    

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, running Node app from Docker!');
});

app.use("", (req, res) => {
  res.status(404).json({
    status: "Fail",
    message: "This is the default 404 route, app running from Docker container"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on ${process.env.HOST}:${PORT}`);
});