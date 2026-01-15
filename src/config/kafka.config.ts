import { Kafka, logLevel, Partitioners } from 'kafkajs';

export const kafkaClient = new Kafka({
  clientId: 'example',
  brokers: [Bun.env.KAFKA_BROKER || "localhost:9092"],
  connectionTimeout: 10000,
  requestTimeout: 30000,
  retry: {
    initialRetryTime: 100,
    retries: 8
  },
  logLevel: logLevel.ERROR,
});

export const admin = kafkaClient.admin();

export const setTopic = async (topic: string) => {
  await admin.connect();

  const topics = await admin.listTopics();
  if (topics.includes(topic)) {
    console.log("Topic already exists");
    await admin.disconnect();
    return;
  }
  await admin.createTopics({
    topics: [
      {
        topic,
        numPartitions: 1,
      },
    ],
  });
  await admin.disconnect();
  return
}

export const consumer = kafkaClient.consumer({ groupId: Bun.env.KAFKA_GROUP_ID || "example-group" });

export const producer = kafkaClient.producer({
  createPartitioner: Partitioners.LegacyPartitioner,
});


export async function connectProducer() {
  try {
    await producer.connect();
    console.log("Kafka Producer Connected");
    return;
  } catch (err) {
    console.error("Failed to connect Kafka:", err);
    return;
  }
}

