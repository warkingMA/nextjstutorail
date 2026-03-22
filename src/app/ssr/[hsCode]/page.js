import dbConnect from "@/lib/db";
import PSchema from "@/models/Product";
import { notFound } from "next/navigation";

export default async function Page({params}) {

    const { hsCode } = await params

    await dbConnect()

    const all = await PSchema.find({}).lean()


    // find the code in the database
    const product = await PSchema.findOne({code: hsCode}).lean()
    
    if(!product) return notFound();

    return (
        <main>
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <div className="mt-4 p-4 bg-gray-100 rounded">
                <p>HS Code: {product.code}</p>
                <p>Description: {product.description}</p>
            </div>
        </main>
    )
}