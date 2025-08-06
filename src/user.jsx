import axios from "axios"
import { useEffect, useState } from "react"

function User(){
    const[Data, setData] = useState([])
    
    const handleReadData = () =>{
        axios.get("https://jsonplaceholder.typicode.com/posts").then((response) => {
            setData(response.data)
        })
        

    }

    useEffect(() => {
        handleReadData()
    },[])
    return <div>
       
        <table className="mt-10 ml-10 w-[80%]">
            <thead>
                <tr className="bg-teal-500 text-3xl font-bold text-center ">
                <td className="px-12 py-3">userid</td>
                <td className="px-12 py-3">Id</td>
                <td className="px-12 py-3">Title</td>
                <td className="px-12 py-3">Body</td>
                </tr>
            </thead>
            {
                Data.map((item) => {
                    return  <tbody>
                <tr>
                    <td className="px-12 text-center border-l-2 border-black border-b-2 text-2xl  ">{item.userId}</td>
                    <td className="px-12 text-center border-l-2 border-black border-b-2 text-2xl ">{item.id}</td>
                    <td className="px-12 text-center border-l-2 border-black border-b-2 text-2xl ">{item.title}</td>
                    <td className="px-12 text-center border-l-2 border-black border-b-2 text-2xl border-r-2 ">{item.body}</td>
                </tr>
            </tbody>
                })
            }
            
        </table>
    </div>
}

export default User