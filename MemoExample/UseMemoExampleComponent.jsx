import { useEffect, useMemo, useState } from "react";

const UseMemoExampleComponent = () =>{

    const [num,setNum] = useState();
     const [text, setText] = useState("");

    
    const setSqr = (num)=>{
         console.log("sqr function running...");
    return num*num;
    }

    // const result = setSqr(num);

    // console.log(result);
const result = useMemo(()=>{
return setSqr(num)
},[num])
console.log(result);

return(<>
    <input type="Number" value={num} onChange={(e)=>setNum(e.target.value)}/>

    
    Number:{num}

  <span> <input type="text" value={text} onChange={(e)=>setText(e.target.value)}/>

    Text:{text}</span> 
</>)
}

export default UseMemoExampleComponent;