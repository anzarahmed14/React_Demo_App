import CalculationComponent from "../MemoExample/CalculationComponent"
import CustomHookComponent from "../MemoExample/CustomHookComponent"
import UseMemoExampleComponent from "../MemoExample/UseMemoExampleComponent"
import ParentComponent2 from "./ChildToParent/ParentComponent2"
import ParentComponent4 from "./ContextComponent/ParentComponent4"
import ParentComponentv2 from "./Example/ChildToParent/ParentComponentv2"
import ParentComponentv1 from "./Example/ParentToChild/ParentComponentv1"
import ParentComponentv3 from "./Example/SiblingComponent/ParentComponentv3"
import ParentComponent from "./ParentToChild/ParentComponent"
import ParentComponent3 from "./SiblingComponent/ParentComponent3"


function App() {


  return (
    <>
      <div>
      {/* <ParentComponentv3/> */}
      {/* <CustomHookComponent/> */}
      <UseMemoExampleComponent/>
      </div>
     
    </>
  )
}

export default App
