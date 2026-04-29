import { useState } from "react";
import "./App.css";
let interval;
export default function App(){
  const [clocks, setclocks]= useState(0);
  const [running, setrunning]= useState(false);
  
  function handleSubmit(e){
    e.preventDefault();
    if(running) return;
    setrunning(true);
  interval=setInterval(()=>{
      setclocks((prev)=> prev+1);
    },1000);
  }
function handleStop(){
  setrunning(false);
  clearInterval(interval);
}
function reset(){
  setclocks(0);
  setrunning(false);
}
  return(
    <div className="App">
      <h1>Stopwatch</h1>
      <h2>{clocks}</h2>
        <button type="submit" onClick={handleSubmit} disabled={running}>Start</button>
        <button type="button" onClick={handleStop} disabled={!running}>Stop</button>
        <button type="button" onClick={reset} disabled={running}>Reset</button>
       </div>
  )
}
