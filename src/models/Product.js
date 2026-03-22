import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    title : String,
    description: String,
    code: String
}, {collection: "tuto"})


export default mongoose.models.PSchema || mongoose.model("PSchema", ProductSchema);