import { useState } from "react"

const ChildComponent2 =({sendData})=>{

    const[message, setMessage] =  useState("");

    const onButtonClick =()=>{
        sendData(message)
    }

    const onTextFildeChange=(e)=>{
        const value  = e.target.value; 

        setMessage(value);
    }

    return(<>
   
        <input type="text" name="name" value={message} onChange={(e)=>onTextFildeChange(e)} ></input>

        <button onClick={()=>onButtonClick()}>Send Message</button>
        
    </>)
}
export default ChildComponent2;
