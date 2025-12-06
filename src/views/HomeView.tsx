import Header from "../components/Header"
import SearchForm from "../components/SearchForms"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export const HomeView=()=>{
    const navigate = useNavigate();

    useEffect(()=>{
        const token = localStorage.getItem('AUTH_TOKEN');

        if(token){
            navigate('/admin')
        }
        

    },[navigate])
    



    return(
        <>
             <Header/>

            <main className="bg-gray-100 py-10 min-h-screen bg-no-repeat bg-right-top lg:bg-home lg:bg-home-xl">
                <div className="max-w-5xl mx-auto mt-10">
                    <div className="lg:w-1/2 px-10 lg:p-0 space-y-6">
                        <h1 className="text-6xl font-black">
                            Todas tus <span className="text-cyan-400">Redes Sociales</span> en un enlace
                        </h1>

                        <p className="text-slate-800 text-xl">Unete a mas de 50 mil developers compartiendo sus redes sociales, comparte tu perfil de TikTok, Instagram, Github y más.</p>
                        
                        <SearchForm/>
                    
                    </div>
                </div> 
            </main>



        </>
    )
}