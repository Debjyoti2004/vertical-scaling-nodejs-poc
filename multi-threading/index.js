import express from "express";
import cluster from "cluster";
import os from "os";

const totalCPUs = os.cpus()?.length || 1;
const PORT = 3000;

if (cluster.isPrimary) {
  console.log(`🖥️  Number of CPUs: ${totalCPUs}`);
  console.log(`👑 Primary process ${process.pid} is running`);

  // Fork workers for each CPU core
  for (let i = 0; i < totalCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`⚠️ Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });

} else {
  const app = express();
  console.log(`🚀 Worker ${process.pid} started`);

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.get("/PID", (req, res) => {
    res.send(`Process ID: ${process.pid}`);
  });

  app.get("/api/:n", (req, res) => {
    let n = Number(req.params.n);

    if (Number.isNaN(n) || n < 0) {
      return res.status(400).send("❌ Please provide a valid positive number.");
    }

    // Heavy computation (no limit)
    let count = 0;
    for (let i = 0; i <= n; i++) {
      count += i;
    }

    res.send(`✅ Final count: ${count} | Worker: ${process.pid}`);
  });

  app.listen(PORT, () => {
    console.log(`✅ Worker ${process.pid} listening on port ${PORT}`);
  });
}
