"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"


export default function SignInView() {
    const router = useRouter()
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target
        setFormData({...formData, [name]: value})
    }

    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        console.log(formData)

        const res = await fetch('/api/signin',{
            method:"POST",
            headers:
            {
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData)
        })

        if (res.ok){
            router.push('/dashboard')
        }else{
            alert('Something went wrong')
        }
        }

    
  return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center gap-2 m-10 bg-[#111] w-md rounded-xl text-white p-4">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="bg-amber-50 rounded-md text-black px-2" />

            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} className="border border-white rounded-md px-2" />

            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md">Sign In</button>
        </form>
  )
}