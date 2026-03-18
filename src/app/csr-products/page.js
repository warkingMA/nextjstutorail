"use client"
import { useState, useEffect} from "react";

export default function Products() {
    const [products, setProducts] = useState([])
    useEffect(() => {
        const getProducts = async () => {
            try{
                const r = await fetch("https://fakestoreapi.com/products");
                const data = await r.json();
                setProducts(data);
            } catch (err) {
                console.error("failed to load the data", err)
            }
        }
        getProducts();
    }, []);

    return (
        <main className="container">
            <div className="grid grid-cols-3 gap-10">
            {products && products.map(p => (
                <div key={p.id} className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:gb-gray">
                    <h2>{p.title}</h2>
                    <span>{p.price}</span>
                    <p>{p.description}</p>
                    <span>{p.category}</span>
                </div>
                ))}
            </div>
        </main>
    )
}