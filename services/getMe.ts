import { BASE_API_URL } from "@/global";
import { getCookie } from "@/lib/client-cookies"
import { Data, GetMe } from "../types/getMe";
import axios from "axios";

type responsedata = {
  status: boolean;
  message: string;
  data?: Data;
}

const GetmeApi = async (): Promise<responsedata> => {
  try {

    const token = await getCookie('owner_token');
    console.log(token);
    const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/owner/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'app-key': `8648e4a8b4c986c7809ae97f421fca9d29026290`,
        'authorization': `Bearer ${token}`
      },
 
    });
    const data: Data = response.data;
    return {
      status: true,
      message: "Successfully fetched user data",
      data: data
    }



  } catch (error) { 
    return {
      status: false,
      message: "Failed to fetch user data",
      data: {} as Data
    };


  }

}
export default GetmeApi;