export default async function blog({params}) {
    const { blogid } = await params
    return <div className="greeting">Hello from the  
    <strong className="special"> blog</strong> page
    and the blog id is: {blogid}
    </div>
}