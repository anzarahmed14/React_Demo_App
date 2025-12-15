import { useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent =()=>{

      const [inputValue, setInputValue] = useState("");
    const [name, setName] = useState("John");

      
    const handleOnClick=()=>{
       setName(inputValue);  // pass textbox value on button click
    }  

    const onTextFiledChange=(e)=>{
        const value = e.target.value;

        setInputValue(value);


    }

    return(<>



        <ChildComponent name= {name} /><br>
        </br>
        <input type="text" value={inputValue} onChange={(e)=>onTextFiledChange(e)}></input>
        <button onClick={()=>handleOnClick()}> Set Name</button>

    </>)
}
export default ParentComponent;
