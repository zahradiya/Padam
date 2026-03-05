'use client';
import Link from "next/link";
import { BASE_API_URL } from "@/global"
import { storeCookie } from "../../../lib/client-cookies";
import axios from "axios"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react"
import { ToastContainer, toast } from "react-toastify"

type responseLogin ={
    success: boolean
    message: string 
    token?: string
    role?: string
}

const LoginPage = () => {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const router = useRouter();

const handleSubmit = async (e: FormEvent) => {
       try {
           e.preventDefault()
           const url = `${BASE_API_URL}/auth`
           const payload = JSON.stringify({ username, password })
           const response = await axios.post(url, payload, {
               headers: { "Content-Type": "application/json", 'app-key': '91a26d88ccee18a8ae528543febebf0d5ee0cd9b'
               },
           })
           const data: responseLogin = response.data
           if (data.success == true) {
                if (data.role === 'CUSTOMER'){
                toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 2000 })
                storeCookie("token", data.token||'')
                storeCookie("role", data.role ||'')
                setTimeout(() => router.replace(`/customer/dashboard`),1000)
                }
               else {
                toast('anda bukan customer', { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 2000 })
               }
           }
           else toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "warning" })
       } catch (error) {
           console.log(error);
           toast(`Something wrong`, { hideProgressBar: true, containerId: `toastLogin`, type: "error" })
       }
   }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
          <ToastContainer containerId={`toastLogin`} />
        <div className="w-4/12 p-8 bg-white rounded-2xl shadow-md">
            <h1 className="text-center text-2xl font-bold mb-4 text-black">Admin Login</h1>
            <form onSubmit={handleSubmit} >
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="username">Username</label>
                    <input className="text-black w-full p-2 border border-gray-300 rounded-2xl" type="text" id="username" name="username" onChange={e => setUsername(e.target.value)} />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                    <input className="text-black w-full p-2 border border-gray-300 rounded-2xl" type="password" id="password" name="password" onChange={e => setPassword(e.target.value)} />
                </div>
                <button className="w-full bg-gradient-to-r from-yellow-900 via-yellow-700 to-yellow-500 text-white p-2 rounded-2xl hover:bg-yellow-300" type="submit">Login</button>
            </form >
            <div>
                <p className="mt-4 text-center text-gray-600">Belum punya akun? <Link href="
                /admin/register" className="text-yellow-700 hover:underline">Daftar</Link></p>
            </div>
        </div>
    </div>
  )
};
export default LoginPage;