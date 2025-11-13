import { useState, useEffect } from "react";
import useDocumentTitle from "./hooks/useDocumentTitle";

const STORAGE_KEY = "counter.v1";
const AUTOSAVE_DELAY_MS = 500;
const DEBUG = true;
const log = (...a) => DEBUG && console.log("[Counter]", ...a);

// Update the countHistory
export default function Counter() {
  // const [historyTracking, setHistoryTracking] =useState<number[]>([]);
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("idle");
  const [count, setCount] = useState(0);
  const [history, setCountHistory] = useState([]);
    useDocumentTitle('Counter App');



  // useEffects here...
  useEffect(() => {
    setCountHistory(prev =>[...prev, count] )
    log("count changed", count);
  }, [count]);

  useEffect(() => {
    setStatus("saving");
    const id = setTimeout(() => {
      try {
        const payload = { count, step, history };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        setStatus("saved");
        log("Autosaved:", payload);
      } catch (e) {
        console.error("[Counter] Autosave failed:", e);
        setStatus("error");
      }
    }, AUTOSAVE_DELAY_MS);

    return () => clearTimeout(id); 
  }, [count, step, history]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setCount((c) => {
          const next = c + step;
          console.log("ArrowUp:", { prev: c, next, step });
          return next;
        });
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setCount((c) => {
          const next = c - step;
          log("ArrowDown:", { prev: c, next, step });
          return next;
        });
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [step]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed &&
        typeof parsed.count === "number" &&
        typeof parsed.step === "number" &&
        Array.isArray(parsed.history)
      ) {
        setCount(parsed.count);
        setStep(Math.max(1, parsed.step));
        setCountHistory(parsed.history.length ? parsed.history : [parsed.count]);
        log("Loaded from storage:", parsed);
      }
    } catch (e) {
      console.error("[Counter] Load failed:", e);
    }
  }, []);


  // function incrementHandle(){
  //   setCount(prevCount => prevCount + 1);
  //   log(count);
  // }

  // function decrementHandle(){
  //   setCount(prevCount => prevCount - 1);
  //   log(count);
  // }

  function incrementHandle() {
    setCount((prev) => {
      const next = prev + step;
      log("Increment click:", { prev, next, step });
      return next;
    });
  }

  function decrementHandle() {
    setCount((prev) => {
      const next = prev - step;
      log("Decrement click:", { prev, next, step });
      return next;
    });
  }

  function onStepChange(e) {
    const raw = e.target.value;
    const parsed = Number(raw);
    const safe = Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : (0);
    setStep(safe);
    log("Step change:", { raw, parsed, safe });
  }

  function resetHandle(){
    setCount(0);
    setStep(0);
    setCountHistory([0]);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ count: 0, step: 0, history: [0] })
      );
    log("Performed Reset");
  }  catch (e) {
     console.error("[Counter] Reset save failed:", e);
     setStatus("error");
    }
  }




  return (
    <div>
      <h1>Counter</h1>
      <h2>Current Count: {count}</h2>

      <div>
        <button onClick={decrementHandle}>Decrement</button>
        <button onClick={incrementHandle}>Increment</button>
        <button onClick={resetHandle}>Reset</button>
      </div>

      <label style={{ display: "inline-flex", gap: 8, alignItems: "center", marginTop: 8 }}>
        Step Value:
        <input type="number" min={1} value={step} onChange={onStepChange} />
      </label>

      <p style={{ opacity: 0.75, minHeight: "1.2em" }}>
        {status === "saved" && "Changes saved."}
        {status === "saving" && "Saving…"}
        {status === "error" && "Save failed (see console)."}
        {status === "idle" && "\u00A0"}
      </p>

      <hr />

      <div>
        <h3>Count History:</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {history.map((n, i) => (
            <span
              key={`${i}-${n}`}
              style={{
                border: "1px solid #ccc",
                padding: "4px 8px",
                borderRadius: 999,
              }}
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      <span>Use ArrowUp to increment and ArrowDown to decrement.</span>
    </div>
  );
}

      
      
      
      
      
      
      
      
      
      
      
      {/* <label>
        Step Value:
        <input type="number" />
      </label>
      
      <div>
        <h3>Count History: </h3>
        <hr />


      </div>

      <span>Use ArrowUp to increment and ArrowDown to decrement.</span>
    </div>
  );
} */}




























































// import { useState } from 'react';

// function Counter() {
//     const [count, setCount] = useState();
//         setCount(count + 0)
//     const [stepValue, setStepValue] = useState()
//         setStepValue(stepValue + 0);
//     const[history, setHistory] = useState([]);

    
//     const increment = () => {
//         setCount(count + 1)
    
//         //    return count + stepValue
//     const decrease = () => {
//         return count - stepValue

//     }
//     }
    
//     useEffect(() => {
//         setHistory()
//             const last = prev[prev.length - 1];
//             return last === count  ? prev : [...prev, count];
//     })
    
//     return (
//         <div>
//             <h1>Counter</h1>
        
//         </div>
//     )

// }
// export default AdvancedCounter;