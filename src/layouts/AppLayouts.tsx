
import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/DevTreeAPI";
import DevTree from "../components/DevTree";

export default function AppLayout() {

    const {data,isLoading,isError} = useQuery({
        //configuracion
        queryFn: getUser,//que funciones va a hacer la consulta a la api
        queryKey: ['user'],//nombre unico de la consulta
        retry:2,
        refetchOnWindowFocus:false
    })

    if(isLoading)return 'Cargando...'
    if(isError) {return <Navigate to={'/auth/login'}/>}
    if(data) return <DevTree data={data}/>

   //console.log(`data: ${data}, isLoading: ${isLoading}, error: ${error?.message}, isError: ${isError}`)    

}