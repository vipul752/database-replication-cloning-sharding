## Sharding Commands

docker exec -it mongo-sharding-mongos-1 mongosh --port 27020

use testdb
db.users.getShardDistribution()

for (let i = 1; i <= 30000; i++) {
db.users.insertOne({
userId: i,
name: "User " + i,
payload: "x".repeat(300)
})
}

db.users.getShardDistribution()

sh.splitAt("testdb.users", { userId: 15000 })

sh.moveChunk(
"testdb.users",
{ userId: 20000 },
"shard2"
)

db.users.getShardDistribution()

use config
db.chunks.find({ ns: "testdb.users" })


## Replica Set Commands

docker exec -it mongo-replication-mongo1-1 mongosh --port 27017

rs.status()

rs.stepUp()

use testdb

db.users.insertMany([
  { name: "A", age: 20 },
  { name: "B", age: 22 }
])

.exit

docker exec -it mongo-replication-mongo2-1 mongosh --port 27018

rs.secondaryOk()
use testdb
db.users.find()

docker stop mongo-replication-mongo1-1

docker exec -it mongo-replication-mongo2-1 mongosh --port 27018
rs.status()
