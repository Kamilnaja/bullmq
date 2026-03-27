import { Queue } from "bullmq";
import { connection } from "./redis-config.ts";

const myQueue = new Queue("foo", { connection });

async function addJobs() {
  await myQueue.add("myJobName", { foo: "bar" });
  await myQueue.add("myJobName", { qux: "baz" });
  console.log("Zadania zostały dodane do kolejki.");
}

addJobs().catch(console.error);
