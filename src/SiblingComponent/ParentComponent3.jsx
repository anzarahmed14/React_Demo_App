import { useState } from "react";
import SiblingComponentA from "./SiblingComponentA";
import SiblingComponentB from "./SiblingComponentB";

const ParentComponent3 =()=>{

      const [data, setData] = useState("");

    return(<>

     <SiblingComponentA sendToParent={setData} /> 
     <br></br>
      <SiblingComponentB receivedData={data} />
      
    </>)
}
export default ParentComponent3;