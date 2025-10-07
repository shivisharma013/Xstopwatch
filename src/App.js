import { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {

  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0)

  useEffect(() => {

    let intervalID;

    if (isRunning) {

      intervalID = setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000);
    }

    return () => clearInterval(intervalID);

  }, [isRunning]);

  const startStop = () => {
    setIsRunning((prev) => !prev);
  }

  const reset = () => {
    setIsRunning(false)
    setElapsedTime(0)
  }

  // const configure = () =>{
  //   minutes
  // }


  return (
    <div className="App">
      <h1>Stopwatch</h1>
      <p>Time: <span>{Math.trunc(elapsedTime / 60)}:{elapsedTime % 60 < 9 ? '0' + elapsedTime % 60 : elapsedTime % 60}</span></p>

      <button onClick={startStop}>{isRunning ? "Stop" : "Start"}</button>
      <button onClick={reset}>Reset</button>

    </div>
  );
}

export default App;
