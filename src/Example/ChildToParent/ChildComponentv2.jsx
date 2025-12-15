import { useState } from "react";

const ChildComponentv2 = ({sendMessage})=>{

    const[message, setMessage] = useState("Hello");

    
  

    const onTextChange = (e)=>{
        const value  = e.target.value;
        setMessage(value)
    } 

   const  onButtonClick = () =>{
  sendMessage(message);
   }


    return(<>
    
        <h1>Hello Child v2</h1>

        <input type="text" value={message} onChange={(e)=>onTextChange(e)} />

        <button onClick={()=>onButtonClick()}>Send</button>

    
    </>)

}
export default ChildComponentv2;