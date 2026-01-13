import express from "express";
import routes from "./routes/index.js";
const app = express();

app.use(express.json());
app.use(express.json()); 
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(routes);

export default app;
