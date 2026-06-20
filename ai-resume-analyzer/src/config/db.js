import { MongoClient } from "mongodb";

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in environment variables");
}

const rawUri = process.env.MONGO_URI || "";
const maskedUri = rawUri.replace(/\/\/.*@/, "//****:****@");
console.log(`🔗 Attempting connection to: ${maskedUri.substring(0, 50)}...`);

const client = new MongoClient(rawUri, {
    serverSelectionTimeoutMS: 20000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 20000,
    tls: true,
    // Atlas specific optimizations
    retryWrites: true,
    w: "majority",
    directConnection: false
});

let db = null;
let connectionPromise = null;

export const connectDB = async () => {
    if (connectionPromise) return connectionPromise;
    
    connectionPromise = (async () => {
        try {
            console.log("📡 Initializing database handshake...");
            await client.connect();
            db = client.db("resume_ai");
            console.log("✅ MongoDB Connection Established");
            return db;
        } catch (err) {
            connectionPromise = null; // Allow retry on next request
            console.error("❌ Database Handshake Failed:", err.message);
            throw err;
        }
    })();

    return connectionPromise;
};

export const getDB = async () => {
    if (!db) {
        await connectDB();
    }
    return db;
};