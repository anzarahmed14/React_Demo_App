import { useState } from "react";
import ChildComponent2 from "./ChildComponent2";

const ParentComponent2 = () => {

    const [message, setMessage] = useState("");

    const receiveData = (data) => {
        setMessage(data);
    };

    return (<>

        <div>
            <ChildComponent2 sendData={receiveData} />
            <p>Message from child: {message}</p>
        </div>


    </>)
}
export default ParentComponent2;
