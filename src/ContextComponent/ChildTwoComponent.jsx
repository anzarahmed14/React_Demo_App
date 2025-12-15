import { useContext } from "react";
import { MyContext } from "./MyContext";

const ChildTwoComponent =()=>{
       const { name, age } = useContext(MyContext);
    return(<>
    {name} {age}
    </>)
}
export default ChildTwoComponent;