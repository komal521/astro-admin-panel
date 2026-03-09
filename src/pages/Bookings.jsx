import { Search, Filter, Download } from "lucide-react"
import { exportToExcel } from "../utils/exportExcel"
import { useState } from "react"

const bookingsData = [

{ id:"AST1021", user:"Rahul Sharma", astrologer:"Pandit Dev", date:"12 Mar 2026", status:"Completed", amount:"₹500" },
{ id:"AST1022", user:"Anjali Verma", astrologer:"Guru Ji", date:"13 Mar 2026", status:"Pending", amount:"₹700" },
{ id:"AST1023", user:"Amit Singh", astrologer:"Astro Neha", date:"14 Mar 2026", status:"Completed", amount:"₹400" },
{ id:"AST1024", user:"Komal Jain", astrologer:"Pandit Dev", date:"15 Mar 2026", status:"Completed", amount:"₹650" },
{ id:"AST1025", user:"Ravi Patel", astrologer:"Mahesh Guru", date:"16 Mar 2026", status:"Pending", amount:"₹550" },
{ id:"AST1026", user:"Neha Kapoor", astrologer:"Rohit Shastri", date:"17 Mar 2026", status:"Completed", amount:"₹600" },
{ id:"AST1027", user:"Pooja Sharma", astrologer:"Sunita Verma", date:"18 Mar 2026", status:"Pending", amount:"₹450" },
{ id:"AST1028", user:"Vikas Gupta", astrologer:"Kiran Patel", date:"19 Mar 2026", status:"Completed", amount:"₹520" },
{ id:"AST1029", user:"Arjun Mehta", astrologer:"Astro Neha", date:"20 Mar 2026", status:"Completed", amount:"₹750" },
{ id:"AST1030", user:"Priya Sharma", astrologer:"Guru Ji", date:"21 Mar 2026", status:"Pending", amount:"₹620" },
{ id:"AST1031", user:"Manish Verma", astrologer:"Pandit Dev", date:"22 Mar 2026", status:"Completed", amount:"₹480" },
{ id:"AST1032", user:"Sneha Gupta", astrologer:"Rohit Shastri", date:"23 Mar 2026", status:"Pending", amount:"₹550" }

]

function Bookings(){

const [search,setSearch] = useState("")
const [showFilter,setShowFilter] = useState(false)

const filtered = bookingsData.filter(item =>
Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
)

return(

<div className="space-y-6">

<h1 className="text-2xl font-bold">Bookings</h1>

{/* ACTION BAR */}

<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

<div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-full md:w-80">

<Search size={18}/>

<input
type="text"
placeholder="Search booking..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="bg-transparent outline-none ml-2 w-full"
/>

</div>

<div className="flex gap-2">

<button
onClick={()=>setShowFilter(!showFilter)}
className="flex items-center gap-2 border px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-black"
>
<Filter size={16}/> Filter
</button>

<button
onClick={()=>exportToExcel(filtered,"bookings")}
className="flex items-center gap-2 border px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-black"
>
<Download size={16}/> Export Excel
</button>

</div>

</div>

{/* FILTER PANEL */}

{showFilter && (

<div className="bg-white p-4 rounded-xl shadow flex gap-3">

<button
onClick={()=>alert("Filter Applied")}
className="px-4 py-2 border rounded-lg hover:bg-yellow-500 hover:text-black"
>
Apply
</button>

</div>

)}

{/* TABLE */}

<div className="bg-white rounded-xl shadow overflow-x-auto">

<table className="min-w-[750px] w-full text-sm">

<thead className="bg-gray-100">

<tr>

<th className="p-3 text-left whitespace-nowrap">Booking ID</th>
<th className="p-3 text-left whitespace-nowrap">User</th>
<th className="p-3 text-left whitespace-nowrap">Astrologer</th>
<th className="p-3 text-left whitespace-nowrap">Date</th>
<th className="p-3 text-left whitespace-nowrap">Status</th>
<th className="p-3 text-left whitespace-nowrap">Amount</th>

</tr>

</thead>

<tbody>

{filtered.map((item)=>(

<tr key={item.id} className="border-b hover:bg-gray-50">

<td className="p-3 whitespace-nowrap">{item.id}</td>
<td className="p-3 whitespace-nowrap">{item.user}</td>
<td className="p-3 whitespace-nowrap">{item.astrologer}</td>
<td className="p-3 whitespace-nowrap">{item.date}</td>

<td className="p-3 whitespace-nowrap">

<span className={`px-2 py-1 text-xs rounded
${item.status==="Completed"
? "bg-green-100 text-green-700"
: "bg-yellow-100 text-yellow-700"}`}>

{item.status}

</span>

</td>

<td className="p-3 whitespace-nowrap">{item.amount}</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}

export default Bookings