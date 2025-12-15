import { useState } from "react";

const SiblingComponentA=({sendToParent})=>{

    const[message, setMessage] = useState(""); 

    const handleButtonClick=()=>{
        sendToParent(message);
    }


    const onTextFiledChange = (e)=>{
        
        const value =  e.target.value;
        setMessage(value);
    }



    return(<>
    
    <input type="text" value={message} onChange={(e)=>onTextFiledChange(e)}></input>
    <br></br>

    <button onClick={()=>handleButtonClick()}>Send To Parent</button>
    
    </>)
}
export default SiblingComponentA;