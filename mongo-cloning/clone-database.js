const { MongoClient } = require("mongodb");

async function cloneDatabase(sourceUri, targetUri, sourceDbName, targetDbName) {
  const sourceClient = new MongoClient(sourceUri);
  const targetClient = new MongoClient(targetUri);

  try {
    await sourceClient.connect();
    await targetClient.connect();

    const sourceDb = sourceClient.db(sourceDbName);
    const targetDb = targetClient.db(targetDbName);
    const collections = await sourceDb.listCollections().toArray();

    for (const collectionInfo of collections) {
      const collectionName = collectionInfo.name;
      const sourceCollection = sourceDb.collection(collectionName);
      const targetCollection = targetDb.collection(collectionName);

      const documents = await sourceCollection.find({}).toArray();

      if (documents.length > 0) {
        await targetCollection.insertMany(documents);
      }

      const indexes = await sourceCollection.indexes();
      for (const index of indexes) {
        if (index.name === "_id_") {
          continue;
        }

        const { name, key, ns, v, ...options } = index;
        await targetCollection.createIndex(key, { ...options, name });
      }

      console.log(
        `Cloned ${documents.length} documents from ${collectionName}`,
      );
    }

    console.log(`Database cloned from ${sourceDbName} to ${targetDbName}`);
  } finally {
    await sourceClient.close();
    await targetClient.close();
  }
}

const sourceUri = process.env.SOURCE_MONGO_URI || "mongodb://localhost:27017";
const targetUri = process.env.TARGET_MONGO_URI || "mongodb://localhost:27018";
const sourceDbName = process.env.SOURCE_DB_NAME || "testdb";
const targetDbName = process.env.TARGET_DB_NAME || "testdb_clone";

cloneDatabase(sourceUri, targetUri, sourceDbName, targetDbName).catch(
  (error) => {
    console.error("Clone failed:", error);
    process.exit(1);
  },
);
