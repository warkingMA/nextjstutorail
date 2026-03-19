
"use client"
import {redirect } from "next/navigation"
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button"
import {useRef, useState} from "react";
import {useRouter, useParams} from "next/navigation"

export default function TodoUpdate() {
    const params = useParams()
    console.log(params.todoId)

    const title = useRef(null);
    const [isCompleted, setIsCompleted] = useState(false)
    const router = useRouter()

    const callBack = async (e) => {
        e.preventDefault()
        const tValue = title.current.value || "";
        const r = await fetch(`http://localhost:3001/todos/${params.todoId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({title: tValue, status: isCompleted})
        })
        const todo = await r.json()
        if(r.ok) {
            router.push("/todos")
        }
    }
    return (
        <main className="container mx-auto py-10">
            <form className="flex flex-col gap-y-2">
                <Label htmlFor="titlee">Title:</Label>
                <Input ref={title}type="text" name={"title"} id={"title"} placeholder="Enter your title"/>
                <div className="flex items-center space-x-2">
                    <Label htmlFor="completed">Completed</Label>
                    <Switch checked={isCompleted} onCheckedChange={(checked)=> setIsCompleted(checked)} id="completed" />
                </div>
                <Button onClick={callBack}>Create</Button>
            </form>
        </main>
    )
}