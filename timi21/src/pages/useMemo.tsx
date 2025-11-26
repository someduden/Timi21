import { useEffect, useMemo, useState } from "react";

function slowFib(n: number) {
  console.count("slowFib called");
  if (n <= 1) return n;
 
  let a = 0,
    b = 1;
  for (let i = 2; i <= n; i++) {
    const t = a + b;
    a = b;
    b = t;
  }
  return b;
}

export default function UseMemoPage() {
    const [number, setNumber] = useState(10)
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const fibValue = useMemo(() => slowFib(number), [number])
    console.count("UseMemoPage render")

    useEffect(() => {
        console.log("SlowFib function er að runna aftur")
    }, [fibValue])
    return (
        <div style={{backgroundColor: isDarkTheme ? "black" : "white",
            color: isDarkTheme? "white" : "black"
        }}>
            <div>
                <h3>Æfing 1: Memorize slowFib niðurstöðu</h3>
                <p>Reikna Fibonacci af: </p>
                <input type="number" value={number} onChange={(e) => setNumber(Number(e.target.value))} />
                <button onClick={() => setIsDarkTheme(!isDarkTheme)}>
                    change theme
                </button>
            </div>
        </div>
    )
}