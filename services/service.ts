import axios, { AxiosError } from "axios";
import { Service } from "../types/getService";
import { getServerCookie } from "@/lib/server-cookies";
import {BASE_API_URL, APP_KEY} from "@/global";
import { redirect } from "next/dist/client/components/navigation";

type ResponseData = {
    status: boolean
    message: string
    data?: Service[]
}
export const GetService = async (): Promise<ResponseData>=>{
    try{
        const token = await getServerCookie("token");
        const response = await axios.get(`${BASE_API_URL}/services?page=1&quantity=10`,{
            headers:{
                "Content-Type": "application/json",
                'app-key': `${APP_KEY}`,
                'authorization': `Bearer ${token}`
            }
        } )
        const data = response.data
        return {
            status: true,
            message: "Services fetched successfully",
            data: data.data
        }
    } catch(error){
        return {
            status: false,
            message: "Failed to fetch services",
        };  
    }
}
export const AddService = async (id: number | undefined, serviceData: { name: string; min_usage: number; max_usage: number; price: number; }): Promise<ResponseData>=>{
    try{
        const token = await getServerCookie("token");   
        const response = await axios.post(`${BASE_API_URL}/services`, serviceData,{
            headers:{
                "Content-Type": "application/json",
                'app-key': `${APP_KEY}`,
                'authorization': `Bearer ${token}`
            }
        } ) 
        const data = response.data
        return {
            status: true,
            message: "Service added successfully",
            data: data.data
        }
    }
    catch(error){
        return {
            status: false,      
            message: "Failed to add service",
        };
    }
}

export const DropService = async (serviceId: number): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        const response = await axios.delete(`${BASE_API_URL}/services/${serviceId}`, {
            headers: {
                "Content-Type": "application/json",
                'app-key': `${APP_KEY}`,
                'authorization': `Bearer ${token}`
            }
        })      
        const data = response.data
        return {
            status: true,
            message: "Service deleted successfully",
            data: data.data
        }
    }
    catch (error) {
        return {
            status: false,
            message: "Failed to delete service",
        };
    }
}
