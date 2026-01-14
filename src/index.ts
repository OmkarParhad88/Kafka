import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
const app: Application = express();
const PORT = Bun.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", async (req: Request, res: Response) => {
  return res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


