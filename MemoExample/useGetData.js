import { useEffect, useState } from "react";
import axios from "axios";

const useGetData = (url)=>{
    const [data,setData] = useState(null);

    useEffect(()=>{
        axios.get(url)
         .then((res) => res.data)
      .then((data) => setData(data));
    },[url])

    
    return [data];
}

export default useGetData;