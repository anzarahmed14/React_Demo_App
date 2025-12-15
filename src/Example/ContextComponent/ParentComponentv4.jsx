import ChildComponentv41 from "./ChildComponentv41";
import { MyContext1 } from "./MyContext1";

const ParentComponentv4 = ()=>{

    

    return(<>
    
   
   <MyContext1.Provider>
    <br></br>
    <ChildComponentv41/>
    <br></br>
    <ChildComponentv42/>
    <br></br>
   </MyContext1.Provider>


    </>)

}
export default ParentComponentv4;