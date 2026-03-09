import { Search, Filter, Download, MoreHorizontal } from "lucide-react"
import { exportToExcel } from "../utils/exportExcel"
import { useState } from "react"

const astrologersData = [

{ id:1, name:"Nilesh Joshi", email:"nilesh@gmail.com", phone:"9876543210", experience:"10 Years", price:"₹500" },
{ id:2, name:"Sunita Verma", email:"sunita@gmail.com", phone:"9876543211", experience:"8 Years", price:"₹400" },
{ id:3, name:"Rakesh Gupta", email:"rakesh@gmail.com", phone:"9876543212", experience:"6 Years", price:"₹350" },
{ id:4, name:"Pandit Dev", email:"dev@gmail.com", phone:"9876543213", experience:"12 Years", price:"₹600" },
{ id:5, name:"Astro Neha", email:"neha@gmail.com", phone:"9876543214", experience:"7 Years", price:"₹450" },
{ id:6, name:"Mahesh Guru", email:"mahesh@gmail.com", phone:"9876543215", experience:"15 Years", price:"₹700" },
{ id:7, name:"Kiran Patel", email:"kiran@gmail.com", phone:"9876543216", experience:"9 Years", price:"₹480" },
{ id:8, name:"Rohit Shastri", email:"rohit@gmail.com", phone:"9876543217", experience:"11 Years", price:"₹520" },
{ id:9, name:"Anjali Mishra", email:"anjali@gmail.com", phone:"9876543218", experience:"5 Years", price:"₹300" },
{ id:10, name:"Vikas Tiwari", email:"vikas@gmail.com", phone:"9876543219", experience:"14 Years", price:"₹650" },
{ id:11, name:"Suresh Pandit", email:"suresh@gmail.com", phone:"9876543220", experience:"18 Years", price:"₹800" },
{ id:12, name:"Meena Sharma", email:"meena@gmail.com", phone:"9876543221", experience:"6 Years", price:"₹350" },
{ id:13, name:"Rajeev Bhatt", email:"rajeev@gmail.com", phone:"9876543222", experience:"13 Years", price:"₹620" },
{ id:14, name:"Pooja Kapoor", email:"pooja@gmail.com", phone:"9876543223", experience:"4 Years", price:"₹280" },
{ id:15, name:"Amit Trivedi", email:"amit@gmail.com", phone:"9876543224", experience:"10 Years", price:"₹500" }

]

function Astrologers(){

const [search,setSearch] = useState("")
const [showFilter,setShowFilter] = useState(false)
const [activeBtn,setActiveBtn] = useState("")

const filtered = astrologersData.filter(item =>
Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
)

const handleClick=(type)=>{

setActiveBtn(type)

if(type==="filter"){
setShowFilter(!showFilter)
}

if(type==="apply"){
alert("Filters Applied")
}

if(type==="experience"){
alert("Experience Filter")
}

}

return(

<div className="space-y-6">

{/* HEADER */}

<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

<div>

<h1 className="text-2xl font-bold">
Astrologers
</h1>

<p className="text-gray-500 text-sm">
Manage astrologers profiles
</p>

</div>

<button
onClick={()=>alert("Add Astrologer Form Open")}
className="bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-600 transition w-full md:w-auto"
>
+ Add Astrologer
</button>

</div>

{/* ACTION BAR */}

<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

<div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-full md:w-80">

<Search size={18}/>

<input
type="text"
placeholder="Search astrologer..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="bg-transparent outline-none ml-2 w-full"
/>

</div>

<div className="flex gap-2 w-full md:w-auto">

<button
onClick={()=>handleClick("filter")}
className={`flex items-center justify-center gap-2 px-4 py-2 border rounded-lg transition w-full md:w-auto
${activeBtn==="filter"
? "bg-yellow-500 text-black border-yellow-500"
: "bg-white hover:bg-yellow-500 hover:text-black"}
`}
>
<Filter size={16}/> Filter
</button>

<button
onClick={()=>{
setActiveBtn("export")
exportToExcel(filtered,"astrologers")
}}
className={`flex items-center justify-center gap-2 px-4 py-2 border rounded-lg transition w-full md:w-auto
${activeBtn==="export"
? "bg-yellow-500 text-black border-yellow-500"
: "bg-white hover:bg-yellow-500 hover:text-black"}
`}
>
<Download size={16}/> Export Excel
</button>

</div>

</div>

{/* FILTER PANEL */}

{showFilter && (

<div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-3">

<button
onClick={()=>handleClick("experience")}
className="px-4 py-2 border rounded-lg hover:bg-yellow-500 hover:text-black"
>
Experience
</button>

<button
onClick={()=>handleClick("apply")}
className="px-4 py-2 border rounded-lg hover:bg-yellow-500 hover:text-black"
>
Apply
</button>

</div>

)}

{/* TABLE */}

<div className="bg-white rounded-xl shadow overflow-x-auto">

<table className="min-w-[700px] w-full text-sm">

<thead className="bg-gray-100">

<tr>

<th className="p-3 text-left">Name</th>
<th className="p-3 text-left">Email</th>
<th className="p-3 text-left">Phone</th>
<th className="p-3 text-left">Experience</th>
<th className="p-3 text-left">Price</th>
<th className="p-3 text-left">Actions</th>

</tr>

</thead>

<tbody>

{filtered.map((item)=>(

<tr key={item.id} className="border-b hover:bg-gray-50">

<td className="p-3 font-medium">{item.name}</td>
<td className="p-3">{item.email}</td>
<td className="p-3">{item.phone}</td>
<td className="p-3">{item.experience}</td>
<td className="p-3">{item.price}</td>

<td className="p-3">

<button className="p-2 rounded hover:bg-gray-200">
<MoreHorizontal size={18}/>
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}

export default Astrologers