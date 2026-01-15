import express, { type Request, type Response } from "express";
import cors from "cors";
import { connectProducer, setTopic } from "./config/kafka.config";
import { consumeMessage, produceMessage } from "./helper/kafka.helper";
const app = express();
const PORT = Bun.env.APP_PORT || 8000;
const TOPIC = Bun.env.TOPIC || "example-topic";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", async (req: Request, res: Response) => {
  return res.send("Hello World!");
});

app.post("/send", async (req: Request, res: Response) => {
  await produceMessage(TOPIC, req.body);
  return res.send("Message sent");
});

app.get("/consume", async (req: Request, res: Response) => {
  await consumeMessage(TOPIC);
  return res.send("Message consumed");
});

// await setTopic(TOPIC);
await connectProducer();
// await consumeMessage(TOPIC);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});


