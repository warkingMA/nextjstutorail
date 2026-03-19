import "@/app/globals.css"

export default function Todos() {
    return (
        <main className="container mx-auto py-10">
            <div className="relative overflow-x-auto bg-gray-50 shadow-sm rounded-md border border-gray-200">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-t border-default-medium">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-medium">Name</th>
                        <th scope="col" className="px-6 py-3 font-medium">Position</th>
                        <th scope="col" className="px-6 py-3 font-medium">Status</th>
                        <th scope="col" className="px-6 py-3 font-medium">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium transition-colors">
                    <th scope="row" className="flex items-center px-6 py-4 text-heading whitespace-nowrap">
                        <div className="ps-3">
                            <div className="text-base font-semibold">Neil Sims</div>
                            <div className="font-normal text-body">neil.sims@flowbite.com</div>
                        </div>
                    </th>
                    <td className="px-6 py-4">React Developer</td>
                    <td className="px-6 py-4">
                        <div className="flex items-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-success me-2"></div> 
                        Online
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <a href="#" className="font-medium text-fg-brand hover:underline">Edit user</a>
                    </td>
                    </tr>
                </tbody>
                </table>
            </div>
        </main>
    )
}