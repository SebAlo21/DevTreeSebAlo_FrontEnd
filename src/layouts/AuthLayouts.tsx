import {Outlet} from "react-router-dom";
import {Toaster} from "sonner";
import Logo from "../components/Logo";
export default function AuthLayout(){
    return(
        <>
            <div className='bg-slate-800 min-h-screen'>
                <div className='max-w-lg mx-auto pt-10 px-5'>
                    <Logo/>
                </div>
                <div className='max-w-md mx-auto px-5 py-10'>
                    <Outlet/>
                </div>
            </div>
            <Toaster position="top-right" />
        </>
    )
}