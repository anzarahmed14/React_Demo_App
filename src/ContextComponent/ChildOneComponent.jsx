import { useContext } from "react";
import { MyContext } from "./MyContext";


const ChildOneComponent =()=>{
      const { name, age } = useContext(MyContext);
    return(<>

        {name} {age}
    </>)
}
export default ChildOneComponent;