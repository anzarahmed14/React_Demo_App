import { useMemo, useState } from "react";

const CalculationComponent = () => {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    // Expensive function
    const slowCalculation = (num) => {
        console.log("Slow calculation running...");
        for (let i = 0; i < 1000000000; i++) {

            console.log("*")

         } // heavy loop
        return num * 2;
    };

     // const result = slowCalculation(count);

      // useMemo applied here
  const result = useMemo(() => {
    return slowCalculation(count);
  }, [count]);

    return (<>
 <div>
      <h2>Without useMemo</h2>

      <input
      value={text}
        type="text"
        placeholder="Type something"
        onChange={(e) => setText(e.target.value)}
      />

      <p>Count: {count}</p>
      <p>Result: {result}</p>

      <button onClick={() => setCount(count + 1)}>Increase Count</button>
    </div>
    </>)

}
export default CalculationComponent;