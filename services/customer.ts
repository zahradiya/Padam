import { APP_KEY, BASE_API_URL } from '@/global';
import { getServerCookie } from '../lib/server-cookies';
import { Customer } from '../types/Customer';
import axios from 'axios';
type ResponseData = {
    status: boolean
    message: string
    data?: Customer[]
    count?: number
}
export const GetCustomerApi = async (): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        const response = await axios.get(`${BASE_API_URL}/customers?page=1&quantity=10&search=`, { 
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'app-key': 'b03cc2bae04d1b2dc3abe2d60fcabb5a17089a52',
                'authorization': `Bearer ${token}`
            },
        });
        const data = response.data;
        return {
            status: true,
            message: "Customer data fetched successfully",
            data: data.data
        };
    } catch (error) {
        return {
            status: false,
            message: "Failed to fetch customer data",
        };
    }   
} 
