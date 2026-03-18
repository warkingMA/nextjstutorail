export default async function Products() {

    const r = await fetch("https://fakestoreapi.com/products", {
        "cache": "no-store"
    });
    const products = await r.json()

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