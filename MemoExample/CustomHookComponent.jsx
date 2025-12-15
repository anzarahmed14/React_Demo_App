import { useEffect, useState } from "react";
import useFetch from "./useFetch";

const CustomHookComponent = () => {


    //const [data, setData] = useState(null);

    // useEffect(() => {
    //     fetch("https://jsonplaceholder.typicode.com/todos")
    //         .then((res) => res.json())
    //         .then((data) => setData(data));
    // }, []);

     const [data] = useFetch("https://jsonplaceholder.typicode.com/todos");


    return (<>
        {data &&
            data.map((item) => {
                return <p key={item.id}>{item.title}</p>;
            })}
    </>)
}
export default CustomHookComponent;