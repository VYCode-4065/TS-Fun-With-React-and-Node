import { useEffect, useState } from "react";

interface FetchState<T>{
    data:T|null;
    loading:boolean;
    error:string | null;
    status:number|null;
}

export function useFetch<T>(url:string):FetchState<T>{
    const [state,setState] = useState<FetchState<T>>({
        data:null,
    loading:true,
    error: null,
    status:200
    })

    async function fetchData(){
        try {
            const response = await fetch(url);
        const data = await response.json();
        setState(prev=>({...prev,data:data}))
        } catch (error) {
            setState(prev=>({...prev,error:(error as string)}))
        }finally{
            setState(prev=>({...prev,loading:false}))
        }
    }

  useEffect(()=>{
    fetchData();
  },[])

  return state
}
