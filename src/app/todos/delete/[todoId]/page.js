import {redirect } from "next/navigation"

export default async function TodoDelete({params}) {
    const { todoId } = await params
    const data = await fetch(`http://localhost:3001/todos/${todoId}`, { 
        method: "DELETE"
    })
    const todo = await data.json()
    if (data.ok) {
        redirect("/todos")
    }
    return (
        <div>{todoId}</div>
    )
}