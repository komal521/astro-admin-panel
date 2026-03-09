import { Search, Filter, Download } from "lucide-react"
import { exportToExcel } from "../utils/exportExcel"
import { useState } from "react"

const usersData = [

{ id:1, name:"Rahul Sharma", email:"rahul@gmail.com", phone:"9876543210", zodiac:"Leo" },
{ id:2, name:"Anjali Verma", email:"anjali@gmail.com", phone:"9876543211", zodiac:"Cancer" },
{ id:3, name:"Amit Singh", email:"amit@gmail.com", phone:"9876543212", zodiac:"Aries" },
{ id:4, name:"Komal Jain", email:"komal@gmail.com", phone:"9876543213", zodiac:"Pisces" },
{ id:5, name:"Ravi Patel", email:"ravi@gmail.com", phone:"9876543214", zodiac:"Scorpio" },
{ id:6, name:"Neha Kapoor", email:"neha@gmail.com", phone:"9876543215", zodiac:"Virgo" },
{ id:7, name:"Pooja Sharma", email:"pooja@gmail.com", phone:"9876543216", zodiac:"Gemini" },
{ id:8, name:"Vikas Gupta", email:"vikas@gmail.com", phone:"9876543217", zodiac:"Taurus" },
{ id:9, name:"Arjun Mehta", email:"arjun@gmail.com", phone:"9876543218", zodiac:"Sagittarius" },
{ id:10, name:"Priya Sharma", email:"priya@gmail.com", phone:"9876543219", zodiac:"Libra" }

]

function Users(){

const [search,setSearch] = useState("")
const [showFilter,setShowFilter] = useState(false)

const filtered = usersData.filter(item =>
Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
)

return(

<div className="space-y-6">

<h1 className="text-2xl font-bold">Users</h1>

<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

<div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-full md:w-80">

<Search size={18}/>

<input
type="text"
placeholder="Search user..."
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
onClick={()=>exportToExcel(filtered,"users")}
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

<div className="bg-white rounded-xl shadow overflow-x-auto">

<table className="min-w-[650px] w-full text-sm">

<thead className="bg-gray-100">

<tr>

<th className="p-3 text-left whitespace-nowrap">Name</th>
<th className="p-3 text-left whitespace-nowrap">Email</th>
<th className="p-3 text-left whitespace-nowrap">Phone</th>
<th className="p-3 text-left whitespace-nowrap">Zodiac</th>

</tr>

</thead>

<tbody>

{filtered.map((item)=>(
<tr key={item.id} className="border-b hover:bg-gray-50">

<td className="p-3 font-medium whitespace-nowrap">{item.name}</td>
<td className="p-3 whitespace-nowrap">{item.email}</td>
<td className="p-3 whitespace-nowrap">{item.phone}</td>
<td className="p-3 whitespace-nowrap">{item.zodiac}</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

)

}

export default Users