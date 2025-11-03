const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const port = process.env.port || 3000;
// monogodb
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri = `mongodb+srv://${process.env.MODEL_USER}:${process.env.MODEL_PASS}@cluster1.ofkx5hm.mongodb.net/?appName=Cluster1`;

// midleware
app.use(express.json());
app.use(cors());

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Welcome to my modal project");
});

// VZBz6rJlDl8VlIGf
// ModalDbProduct

async function run() {
  try {
    await client.connect();

    const db = client.db("model-db");
    const modelCollection = db.collection("models");

    app.get("/models", async (req, res) => {
      const cursor = modelCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post("/models", async (req, res) => {
      const body = req.body;
      const result = await modelCollection.insertOne(body);
      res.send(result);
    });

    app.get("/models/:id", async (req, res) => {
      const { id } = req.params;
      const objectId = { _id: new ObjectId(id) };
      const result = await modelCollection.findOne(objectId);
      res.send(result);
    });

    app.patch("/models/:id", async (req, res) => {
      const { id } = req.params;
      const updateBody = req.body;
      const quiry = { _id: new ObjectId(id) };
      const update = {
        $set: {
          name: updateBody.name,
          category: updateBody.category,
          created_by: updateBody.creator,
          downloads: updateBody.download,
          description: updateBody.description,
          thumbnailUrl: updateBody.thumbnailUrl,
        },
      };
      // console.log(update);
      const options = {};
      const result = await modelCollection.updateOne(quiry, update, options);
      res.send(result);
    });

    app.delete("/models/:id", async (req, res) => {
      const { id } = req.params;
      const objectId = { _id: new ObjectId(id) };
      const result = await modelCollection.deleteOne(objectId);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log("Successfull set as your backend and your port ", port);
});
