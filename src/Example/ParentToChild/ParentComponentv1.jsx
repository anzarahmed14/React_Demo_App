import { useState } from "react";
import ChildComponentv1 from "./ChildComponentv1";

const ParentComponentv1 = ()=>{

    const[firstName1, setFirstName] = useState("Ahmed");
    const[lastName1, setLastName] = useState("Ansari");


    const onTextFiledChange = (e)=>{
        const value = e.target.value ; 
        setFirstName(value);
    }


    return(<>
    
    <h1> Hello I am parent</h1>

    <ChildComponentv1 firstName = {firstName1} lastName = {lastName1}/>

    <input type="text" name="firstName1" value={firstName1} onChange={(e)=>onTextFiledChange(e)} />
    
    </>)

}
export default ParentComponentv1;