'use client';
import { register } from "module";
import {BASE_API_URL} from "../../../global"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const RegisterPage = () => {
    const [name, setName] = useState<string>("");
    const [customer_number, setCustomer_number] = useState<string>("");
    const [address, setAddress] = useState<string>("");
    const [phone, setPhone] = useState<string>("");
    const [service_id, setService_id] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const router = useRouter();
    

    const handleSubmit = async (e: React.FormEvent) => { 
        e.preventDefault();
        const url = `${BASE_API_URL}/admins/`
        const payload = JSON.stringify({ name, username, password, phone });
        try {
            const response = await axios.post(url, payload, {
                headers: { 
                    "Content-Type": "application/json", 
                    'app-key': 'b03cc2bae04d1b2dc3abe2d60fcabb5a17089a52  ' 
                },
            });
            const data = response.data
            if (data.success) {
                toast(data.massage, { hideProgressBar: true, containerId: `toastRegister`, type: "success", autoClose: 2000 });
                setTimeout(() =>  router.replace('/admin/login'), 1000);
            } else {
                toast(data.massage, { hideProgressBar: true, containerId: `toastRegister`, type: "warning" });
            }
            
        } catch (error) {

        }
    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
        <div className="w-4/12 p-8 bg-white rounded-2xl shadow-md">
            <h1 className=" text-center text-2xl font-bold mb-4 text-black">Admin Register</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="username">Username</label>
                    <input onChange={(e)=>setUsername(e.target.value)} className="text-black w-full p-2 border border-gray-300 rounded" type="username" id="username" name="username"  />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                    <input onChange={(e)=>setPassword(e.target.value)}  className="text-black w-full p-2 border border-gray-300 rounded" type="password" id="password" name="password"  />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="name">Name</label>
                    <input onChange={e=>setName (e.target.value)} className="text-black w-full p-2 border border-gray-300 rounded" type="text" id="name" name="name" />
                </div>
                   <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="customer_number">Customer number</label>
                    <input onChange={(e)=>setCustomer_number(e.target.value)} className="text-black w-full p-2 border border-gray-300 rounded" type="text" id="customer_number" name="customer_number" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="address">Address</label>
                    <textarea onChange={(e)=>setAddress(e.target.value)} className="text-black w-full p-2 border border-gray-300 rounded" id="address" name="address" ></textarea> 
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="phone">Phone</label>
                    <input onChange={(e)=>setPhone(e.target.value)} className="text-black w-full p-2 border border-gray-300 rounded" type="text" id="phone" name="phone" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="service_id">Service</label>
                    <select onChange={(e)=>setService_id(e.target.value)} className="text-black w-full p-2 border border-gray-300 rounded" id="service_id" name="service_id" >
                        <option value="">Select Service</option>
                        <option value="1">Paket Basic</option>
                        <option value="2">Paket Premium</option>
                        <option value="3">Paket Ultimate</option>
                    </select>

                </div>
               
                <button className="w-full bg-gradient-to-r from-green-900 via-green-700 to-green-500 text-white p-2 rounded hover:bg-green-300" type="submit">Register</button>
            </form>
            <div>
                <p className="mt-4 text-center text-gray-600">Sudah Punya Akun? <Link href="
                /admin/login" className="text-green-700 hover:underline">Login</Link></p>
            </div>
        </div>
    </div>
  )
}
export default RegisterPage;
