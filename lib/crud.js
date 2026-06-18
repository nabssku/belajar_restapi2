const MongoClient = require("mongodb").MongoClient;

const uri =
  "mongodb+srv://nabils24:Nabilsuratno242006@apiku-db.kfe6tej.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const findCollection = async (col) => {
  try {
    await client.connect();
    const database = client.db("apiku");
    const collection = database.collection(col);
    const result = await collection.find({}).project({ _id:0}).toArray();
    const resultku = {
        code: 200,
        message: "Success",
        creator : "Nabils24",
        data: result,
    }
    return resultku;
  } catch (error) {
    console.log(error);
  } finally {
    await client.close();
  }
};

const insertCollection = async (col, data) => {
  try {
    await client.connect();
    const database = client.db("apiku");
    const collection = database.collection(col);
    const result = await collection.insertOne(data);
    const resultku = {
      code: 200,
      message: "Success",
      creator : "Nabils24",
      data: 'Data Berhasil Ditambahkan',
  }
  return resultku;
  } catch (error) {
    console.log(error);
  } finally {
    await client.close();
  }
};

const updateCollection = async (collection, data) => {
    try {
        await client.connect();
        const database = client.db("apiku");
        const collection = database.collection(collection);
        const result = await collection.update
    } catch (error) {
        console.log(error);
            
    }finally{
        await client.close();
    }
}

module.exports = {
    findCollection,
    insertCollection,
    updateCollection
}

