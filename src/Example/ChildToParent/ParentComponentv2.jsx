import { useState } from "react";
import ChildComponentv2 from "./ChildComponentv2";


const ParentComponentv2 = ()=>{

    const[message, setMessage] = useState("");

    const sendMessage1 = (data) => {
        setMessage(data);
    };

    return(<>




       <h1>Hello Parent v2 {message}</h1>

        <ChildComponentv2 sendMessage = {sendMessage1}/>

    </>)

}
export default ParentComponentv2;