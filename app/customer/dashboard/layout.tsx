import AdminSidebar from "@/components/AdminSidebar"

export const metadata = {
   title: 'dashboard | PDAM',
   description: 'Praktikum SMK Telkom Malang',
}


type PropsLayout = {
   children: React.ReactNode
}


const RootLayout = ({ children }: PropsLayout) => {
   return (
       <div>
        <AdminSidebar children={undefined}/>
        {children}
        </div>
   )
}


export default RootLayout                