import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    plot: String,
    genres: [String],
    runtime: Number,
    cast: [String],
    poster: String,
    title: {type: String, unique: true},
    fullplot: String,
    language: [String],
    released: Date,
    directors: [String],
    rated: String,
    awards: {
        wins: String,
        nominations: String,
        text: String,
        lastupdated: Date
    },
    year: Number,
    imdb: {
        rating: Number,
        votes: Number,
        id: Number
    },
    countries: [String],
    type: String,
    tomatoes: {
        viewer: {
            rating: Number,
            numReviews: Number,
            meter: Number
        },
        fresh: Number,
        critic: {
            rating: Number,
            numReviews: Number,
            meter: Number
        },
        rotten: Number,
        lastupdated: Date,
    },
    num_mflix_comments: Number

}, {collection: "movies"})




export default mongoose.models.SMovie || mongoose.model("SMovie", movieSchema)