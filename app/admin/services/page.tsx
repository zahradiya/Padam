import { DropService, GetService } from "@/services/service";
import Link from "next/link";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";
import FormAddService from "./fromAdd";
import DropServiceButton from "./DropService";

const ServicesPage = async () => {
    const { data } = await GetService({name:"", min_usage: 0, max_usage: 0, price: 0});
    console.log(data) ;

return (
        <div className="p-6x">
            <h1 className="text-2xl font-bold mb-4">Admin Services</h1>
            <p>Manage your services here.</p>
            <div className="pt-4">
             <FormAddService label="Tambah Service" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600" />
                <div className="grid grid-cols-5 gap-4 mt-4">
                    {data && data.map((services) => (
                        <div key={services.id} className="border rounded p-4 shadow">
                            <h2 className="text-xl font-semibold mb-2">{services.name}</h2>
                            <p>Min Usage: {services.min_usage}</p>
                            <p>Max Usage: {services.max_usage}</p>
                            <p>Price: {services.price}</p>
                            <FormAddService id={services.id} formData={services}
                             label="Edit" 
                             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2" />
                             <DropServiceButton serviceId={services.id} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
};

export default ServicesPage;