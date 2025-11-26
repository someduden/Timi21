import { useEffect, useRef } from "react"

export default function UseRefPage() {

    const buttonRef = useRef<HTMLButtonElement | null>(null)
    const countDisplayRef = useRef<HTMLSpanElement | null>(null)
    const renderCountRef = useRef(0)

    useEffect(() => {
        renderCountRef.current += 1
        if (countDisplayRef.current) {
            countDisplayRef.current.textContent = String(renderCountRef.current)
        }
    })

    const handleFocusClick = () => {
        buttonRef.current?.focus()
    }

    return (
        <div>
            <div>
                <h3>Æfing 1: Focus on element</h3>
                <button ref={buttonRef} onClick={() => alert("Clicked")}>Click me!</button>
                <button onClick={handleFocusClick}>Focus on "Click me!"</button>
            </div>
            <div>
                <h3>Æfing 2: Render counter</h3>
                <p>
                    Þessi component er búinn að renderast:
                    <span ref={countDisplayRef}></span>
                </p>
            </div>
        </div>
    )
}