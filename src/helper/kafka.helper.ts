import { consumer, producer } from "../config/kafka.config";

export async function produceMessage(topic: string, message: any) {
  try {
    await producer.send({
      topic,
      messages: [{ key: "omkar_parhad", value: JSON.stringify(message) }]

    });
    console.log("kafka producer send")
  } catch (err) {
    console.error("Failed to connect Kafka Producer:", err);
  }

}

export async function consumeMessage(topic: string) {
  try {
    await consumer.connect();
    console.log("Kafka Consumer Connected");
    await consumer.subscribe({ topic, fromBeginning: true });
    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        console.log(
          `Message processed. topic: ${topic} partition: ${partition} value: ${message.value?.toString()} offset: ${message.offset} timestamp: ${message.timestamp} key: ${message.key?.toString()}`
        );
      },
    });

    return "Kafka Consumer Connected";
  } catch (err) {
    console.error("Failed to connect Kafka Consumer:", err);
    return "Failed to connect Kafka Consumer";
  }
}