import { Bell, Search } from "lucide-react";

export default function Topbar() {

    return (

        <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950">

            <div className="relative">

                <Search className="absolute left-3 top-3 w-5 h-5 text-zinc-500" />

                <input
                    placeholder="Search..."
                    className="bg-zinc-900 rounded-xl pl-10 pr-4 py-2 w-80 outline-none border border-zinc-800"
                />

            </div>

            <div className="flex items-center gap-5">

                <Bell />

                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold">

                    Z

                </div>

            </div>

        </header>

    );

}