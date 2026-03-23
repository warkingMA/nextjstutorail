import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title : {type: String, required: true, trim: true, unique: true},
    rating: {type: Number, required: true, min: 1, max: 10},
    language: String,
    year: Number
}, {collection: "movies"})


export default mongoose.models.movie || mongoose.model("movie", movieSchema);