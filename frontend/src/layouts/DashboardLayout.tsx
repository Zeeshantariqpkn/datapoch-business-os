import { ReactNode } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

interface Props {
    children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {

    return (

        <div className="min-h-screen bg-black text-white">

            <Sidebar />

            <div className="ml-64">

                <Topbar />

                <main className="p-8">

                    {children}

                </main>

            </div>

        </div>

    );

}