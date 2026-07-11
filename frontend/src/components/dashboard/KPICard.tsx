import { ReactNode } from "react";

interface Props{
title:string;
value:string;
icon:ReactNode;
}

export default function KPICard({title,value,icon}:Props){

return(

<div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-lg">

<div className="flex justify-between">

<div>

<p className="text-gray-400 text-sm">

{title}

</p>

<h2 className="text-3xl font-bold mt-2">

{value}

</h2>

</div>

<div>

{icon}

</div>

</div>

</div>

)

}