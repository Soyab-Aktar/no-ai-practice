import express, { Application, Request, Response } from "express";

const app: Application = express();
const port = 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello , This is no Ai Project");
});

app.listen(port, () => {
  console.log(`Server is Running on Port : ${port}`);
});
