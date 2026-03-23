import MovieInfo from "@/component/MovieInfo.js"
import dbConnect from "@/lib/db.js";
import SMovie from "@/models/Movie.js"
import {Suspense} from "react"


export default async function Page({params}) {
    await dbConnect()
    const {genre} = await params;

    // const clearName = decodeURIComponent(genre)
    const movie = await SMovie.find({genres: genre}).limit(5).lean()

    if(movie.length < 1) return <div>Movie Not Found</div>


    return (
        <main className="flex items-center m-auto justify-center">
            <Suspense fallback={"laoding..."}>
                {movie.map((m) => <MovieInfo key={m._id} prop={m}/>)}
            </Suspense>
        </main>
    )
}