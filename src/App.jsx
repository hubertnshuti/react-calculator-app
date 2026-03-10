import { useState } from "react"

export default function App() {
  const [text, setText] = useState("0")
  const [a, setA] = useState(null)
  const [op, setOp] = useState("")

  const buttons = [
    ["AC", "+/-", "%", "÷"],
    ["7", "8", "9", "x"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="]
  ]

  const calc = (x, y) => {
    if (op === "+") return x + y
    if (op === "-") return x - y
    if (op === "x") return x * y
    if (op === "÷") return x / y
  }

  const press = (b) => {
    if (!isNaN(b)) {
      setText(text === "0" ? b : text + b)
    } else if (b === "AC") {
      setText("0")
      setA(null)
      setOp("")
    } else if (b === "=") {
      if (a !== null) {
        setText(String(calc(a, Number(text))))
        setA(null)
      }
    } else if (["+", "-", "x", "÷"].includes(b)) {
      setA(Number(text))
      setOp(b)
      setText("0")
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-[420px] bg-zinc-700">
        <div className="h-24 bg-gray-500 text-white text-6xl flex items-end justify-end px-4 pb-2">
          {text}
        </div>

        <div className="grid grid-cols-4">
          {buttons.flat().map((btn, i) => {
            const topBtn = ["AC", "+/-", "%"].includes(btn)
            const operatorBtn = ["÷", "x", "-", "+", "="].includes(btn)
            const zeroBtn = btn === "0"

            return (
              <button
                key={i}
                onClick={() => press(btn)}
                className={`
                  h-24 text-3xl border border-gray-500
                  ${topBtn ? "bg-gray-200 text-black" : ""}
                  ${operatorBtn ? "bg-orange-500 text-white" : ""}
                  ${!topBtn && !operatorBtn ? "bg-gray-400 text-white" : ""}
                  ${zeroBtn ? "col-span-2" : ""}
                `}
              >
                {btn}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}