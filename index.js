const express = require("express");

// Import from generated outputs
const { PrismaClient: PgClient } = require(".prisma/pg");
const { PrismaClient: MongoClient } = require(".prisma/mongo");

const app = express();
app.use(express.json());

const pg = new PgClient();
const mongo = new MongoClient();

// PostgreSQL route
app.post("/users", async (req, res) => {
  const user = await pg.user.create({
    data: { name: req.body.name, email: req.body.email },
  });
  res.json(user);
});

// MongoDB route
app.post("/products", async (req, res) => {
  const product = await mongo.product.create({
    data: { name: req.body.name, price: req.body.price },
  });
  res.json(product);
});

app.get("/users", async (_, res) => res.json(await pg.user.findMany()));
app.get("/products", async (_, res) =>
  res.json(await mongo.product.findMany())
);

app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000")
);
