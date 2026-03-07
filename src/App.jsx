import { useState, useRef } from "react";

const App = () => {
  const timerRef = useRef(null);

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  function toggleTimer() {
    if (isRunning) {
      //limpa o timer
      clearInterval(timerRef.current);
      timerRef.current = null;
    } else {
      //começar o timer
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    setIsRunning(!isRunning);
  }

  return (
    <div className="max-w-md  mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg text-center">
      <h2 className="text-4xl font-semibold mt-4">⏳Timer: {time}</h2>

      <button
        onClick={toggleTimer}
        className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 cursor-pointer font-black"
      >
        {isRunning ? "Parar" : "Iniciar"}
      </button>
    </div>
  );
};

export default App;
