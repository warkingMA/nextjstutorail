
import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';

// mongoose.set("sanitizeFilter", true)

const URI = process.env.MONGODB_URI;

if (!URI) {
    throw new Error('Please define the MONGODB_URI environment variable');
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (cached.conn) return cached.conn;
    console.log("mongodb connected successfully")

    if (!cached.promise) {
        cached.promise = mongoose.connect(URI).then((m) => m);
    }
    
    cached.conn = await cached.promise;
    return cached.conn;
}

export default dbConnect;