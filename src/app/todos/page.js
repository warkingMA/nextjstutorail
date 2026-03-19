import "@/app/globals.css"
import { Button } from "@/components/ui/button";
import Link from "next/link"

export default async function Todos() {

    const data = await fetch("http://localhost:3001/todos" )
    const todos = await data.json()

    return (
        <main className="container mx-auto py-10">
            <div className="relative overflow-x-auto bg-gray-50 shadow-sm rounded-md border border-gray-200">
                <div className="flex justify-end my-2">
                    <Button size={"sm"} >
                        <Link href={`todos/create/`}>Create</Link>
                    </Button>
                </div>
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-t border-default-medium">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium">Name</th>
                            <th scope="col" className="px-6 py-3 font-medium">Status</th>
                            <th scope="col" className="px-6 py-3 font-medium">Action</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                        {todos.map(todo => (
                            <tr key={todo.id}className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium transition-colors">
                                <th scope="row" className="flex items-center px-6 py-4 text-heading whitespace-nowrap">
                                    <div className="ps-3">
                                        <div className="text-base font-semibold">{todo.title}</div>
                                    </div>
                                </th>
                                <td className="px-6 py-4">
                                    <div className="flex items-center">

                                        {todo.status? 
                                            <div className="flex items-center">
                                                <div className="h-2.5 w-2.5 rounded-full bg-success me-2"></div>
                                                Completed
                                            </div>
                                        : 
                                            <div className="flex items-center">
                                                <div className="h-2.5 w-2.5 rounded-full bg-red-500 me-2"></div>
                                                Incompleted
                                            </div>
                                        }
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <Button size={"sm"} >
                                        <Link href={`todos/update/${todo.id}`}>Update</Link>
                                    </Button>
                                    <Button variant="destructive" size={"sm"} >
                                        <Link href={`todos/delete/${todo.id}`}>Delete</Link>
                                    </Button>
                                </td>
                            </tr>
                        ))}
                        
                    </tbody>
                </table>
            </div>
        </main>
    )
}