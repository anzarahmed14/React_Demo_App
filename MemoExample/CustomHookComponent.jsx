import { useEffect, useState } from "react";
import useFetch from "./useFetch";
import useGetData from "./useGetData";

const CustomHookComponent = () => {


    //const [data, setData] = useState(null);

    // useEffect(() => {
    //     fetch("https://jsonplaceholder.typicode.com/todos")
    //         .then((res) => res.json())
    //         .then((data) => setData(data));
    // }, []);

     const [data] = useFetch("https://jsonplaceholder.typicode.com/todos");

     const [getData] = useGetData("http://localhost:900/api/products")

    return (<>
        {getData &&
            getData.map((item) => {
                return <p key={item.id}>{item.productName}</p>;
            })}
    </>)
}
export default CustomHookComponent;