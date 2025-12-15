import { useState } from "react";
import ChildOneComponent from "./ChildOneComponent";
import ChildTwoComponent from "./ChildTwoComponent";
import { MyContext } from "./MyContext";



const ParentComponent4 = () => {
    const [name, setName] = useState("John");
    const age = 25; // static


    const onTextFiledChange = (e) => {
        const value = e.target.value;

        setName(value);
    }


    return (<>



        <MyContext.Provider value={{ name, age }}>
            <br></br>
            <ChildOneComponent />
            <br></br>
            <ChildTwoComponent />
<br></br>

            <input type="text" value={name} onChange={(e) => onTextFiledChange(e)} /> 
            <br></br>

        </MyContext.Provider>





    </>)
}
export default ParentComponent4;