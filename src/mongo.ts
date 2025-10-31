import { Db, MongoClient } from "mongodb";


let client: MongoClient;
let dB: Db;
const dbName = "Mibase";

export const connectMongoDB = async (): Promise<void> => {
  try {
    const mongoUrl = "mongodb+srv://claumurci_db_user:25022002@cluster0.pszozyi.mongodb.net/"

    client = new MongoClient(mongoUrl);
    await client.connect();
    dB = client.db(dbName);
    console.log("Connected to mongodb at db " + dbName);
  } catch (error) {
    console.log("Error mongo: ", error);
  }
};

export const getDb = ():Db => dB;