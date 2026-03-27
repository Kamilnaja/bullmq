import { Worker } from "bullmq";
import { connection } from "./redis-config.ts";

const worker = new Worker(
  "foo",
  async (job) => {
    // Will print { foo: 'bar'} for the first job
    // and { qux: 'baz' } for the second.
    console.log(job.data);
  },
  { connection },
);

worker.on("completed", (job) => {
  console.log(`Sukces: ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.log(`Błąd w ${job?.id}: ${err.message}`);
});
