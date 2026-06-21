# MongoDB Cloning

This folder contains a simple Node.js script that clones a MongoDB database from one server to another.

## What cloning means

Cloning means copying data from a source database into a new target database so the target has the same collections and documents.

## Simple logic

1. Connect to the source MongoDB database.
2. Get the list of databases or collections you want to copy.
3. For each collection:
   - read all documents
   - create the same collection in the target database if it does not exist
   - insert the documents into the target collection
4. Copy indexes if needed.
5. Verify that source and target have the same document counts.

## Code

The main script is [clone-database.js](/Users/vipulkumar/Desktop/curious/ReplicaAndSharding%E2%9C%85/mongo-cloning/clone-database.js).

It does three things:

1. Connects to the source and target MongoDB servers.
2. Copies every document from each collection.
3. Copies indexes so the target database stays close to the source.

## Easy example

```js
// 1. connect to source and target
// 2. read all documents from source.users
// 3. insert them into target.users

const docs = sourceDb.collection("users").find().toArray();
await targetDb.collection("users").insertMany(docs);
```

## Real-world note

For large databases, use `mongodump` and `mongorestore` instead of manual copying.

## Run It

```bash
cd mongo-cloning
npm install
SOURCE_MONGO_URI="mongodb://localhost:27017" \
TARGET_MONGO_URI="mongodb://localhost:27018" \
SOURCE_DB_NAME="testdb" \
TARGET_DB_NAME="testdb_clone" \
npm start
```

## Test It

Use this simple smoke test:

1. Start two MongoDB servers, one as the source and one as the target.
2. Insert a few sample documents into the source database.
3. Run the cloning script.
4. Check that the target database has the same data.

### Seed the source database

```bash
mongosh "mongodb://localhost:27017/testdb"
```

Then run:

```js
db.users.insertMany([
  { name: "Asha", age: 21 },
  { name: "Rahul", age: 25 },
  { name: "Neha", age: 19 },
]);
```

### Run the clone

```bash
SOURCE_MONGO_URI="mongodb://localhost:27017" \
TARGET_MONGO_URI="mongodb://localhost:27018" \
SOURCE_DB_NAME="testdb" \
TARGET_DB_NAME="testdb_clone" \
npm start
```

### Verify the target

```bash
mongosh "mongodb://localhost:27018/testdb_clone"
```

Then check:

```js
show collections
db.users.find().pretty()
db.users.countDocuments()
```

The document count in `testdb_clone.users` should match the source.

### Important note

If you run the script again on the same target database, it will insert the same documents again unless you clear the target first or use a fresh target database name.

## Summary

Cloning is just:

source data -> read -> copy -> write to target -> verify
