import { useState } from "react"

export default function UseStatePage() {

    const [count, setCount] = useState<number>(0)
    const [name, setName] = useState<string>("")

    return (
        <div>
            <div>
                <h2>Æfing 1: Counter</h2>
                <p>
                    Count: <strong>{count}</strong>
                </p>
                <button onClick={() => setCount(count +1)}>+1</button>
                <button onClick={() => setCount(0)}>Reset</button>
                <button onClick={() => setCount(count -1)}>-1</button>
            </div>
        <div>
            <h2>Æfing 2: Insert name</h2>
            <input type="text" placeholder="Type your name..." value={name} onChange={(e) => setName(e.target.value)} />
            <p>Hello, {name || "stranger"}!</p>
        </div>
        </div>
    )
}