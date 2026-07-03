"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"


export default function SignUpView() {
  const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:""
  })

  const router = useRouter()

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name, value} = e.target
    setFormData({...formData,[name]:value})
  }

  const handleSubmit = async(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    console.log(formData)

    const res = await fetch('/api/signup',{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(formData)
    })
    if (res.ok){
      alert("User created successfully!")
      router.push("/signin")
    }else{
      alert("Something went wrong")
    }
    
  }

  
  return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center gap-2 m-10 bg-[#111] w-md rounded-xl text-white p-4">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="bg-amber-50 rounded-md text-black px-2" />

            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="bg-amber-50 rounded-md text-black px-2" />

            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} className="bg-amber-50 rounded-md px-2" />

            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md">Sign Up</button>
        </form>
  )
}