import { useState } from "react";
import ChildComponentv31 from "./ChildComponentv31";
import ChildComponentv32 from "./ChildComponentv32";

const ParentComponentv3 = ()=>{
    
    const[message, setMessage] = useState("");

    const receivedMessage = (data) =>{

        setMessage(data);

    }


    return(<>

        <ChildComponentv31 receivedMessage = {receivedMessage}  />
        <ChildComponentv32 message = {message}/>
    
    </>)

}
export default ParentComponentv3;