sh.addShard("shard1/shard1:27017");
sh.addShard("shard2/shard2:27018");

sh.enableSharding("testdb");
sh.shardCollection("testdb.users", { userId: 1 });
