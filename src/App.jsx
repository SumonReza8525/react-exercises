import { useState } from "react";
import "./App.css";
import Button from "./Button";

function App() {
  const [runs, setRuns] = useState(0);
  const increase = () => {
    const newNum = runs + 1;
    setRuns(newNum);
  };
  const decrease = () => {
    const newNum = runs > 0 ? runs - 1 : 0;
    setRuns(newNum);
  };
  const reset = () => {
    const newNum = 0;
    setRuns(newNum);
  };

  const [four, setFour] = useState(0);

  const numberOfFours = () => {
    const newNum = runs + 4;
    const newFours = four + 1;
    setFour(newFours);
    setRuns(newNum);
  };
  const [six, setSix] = useState(0);
  const numberOfSix = () => {
    const newNum = runs + 6;
    const sixex = six + 1;
    setSix(sixex);
    setRuns(newNum);
  };

  return (
    <>
      <p className="mt-10 text-xl">
        number of 4 :
        <span className="text-xl ml-1 font-bold text-orange-400">{four}</span>
      </p>
      <p className="mt-10 text-xl">
        number of 6 :
        <span className="text-xl ml-1 font-bold text-orange-400">{six}</span>
      </p>
      <h1 className="mt-6">Runs : {runs}</h1>
      <Button
        increase={increase}
        decrease={decrease}
        numberOfFours={numberOfFours}
        reset={reset}
        numberOfSix={numberOfSix}
      ></Button>
    </>
  );
}

export default App;
