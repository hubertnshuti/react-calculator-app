import { useState } from "react"

export default function App() {
  const [display, setDisplay] = useState("0")
  const [firstNumber, setFirstNumber] = useState(null)
  const [operator, setOperator] = useState("")
  const [waitingForNewNumber, setWaitingForNewNumber] = useState(false)

  const buttons = [
    ["AC", "+/-", "%", "÷"],
    ["7", "8", "9", "x"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="]
  ]

  const calculateResult = (num1, num2, sign) => {
    if (sign === "+") return num1 + num2
    if (sign === "-") return num1 - num2
    if (sign === "x") return num1 * num2
    if (sign === "÷") return num2 === 0 ? 0 : num1 / num2
    return num2
  }

  const press = (button) => {
    if (!isNaN(button)) {
      if (display === "0" || waitingForNewNumber) {
        setDisplay(button)
      } else {
        setDisplay(display + button)
      }
      setWaitingForNewNumber(false)
      return
    }

    if (button === ".") {
      if (waitingForNewNumber) {
        setDisplay("0.")
        setWaitingForNewNumber(false)
      } else if (!display.includes(".")) {
        setDisplay(display + ".")
      }
      return
    }

    if (button === "AC") {
      setDisplay("0")
      setFirstNumber(null)
      setOperator("")
      setWaitingForNewNumber(false)
      return
    }

    if (button === "+/-") {
      if (display !== "0") {
        if (display.startsWith("-")) {
          setDisplay(display.slice(1))
        } else {
          setDisplay("-" + display)
        }
      }
      return
    }

    if (button === "%") {
      setDisplay(String(Number(display) / 100))
      return
    }

    if (button === "=") {
      if (firstNumber !== null && operator !== "") {
        const result = calculateResult(firstNumber, Number(display), operator)
        setDisplay(String(result))
        setFirstNumber(null)
        setOperator("")
        setWaitingForNewNumber(true)
      }
      return
    }

    if (["+", "-", "x", "÷"].includes(button)) {
      if (firstNumber === null) {
        setFirstNumber(Number(display))
      } else if (!waitingForNewNumber) {
        const result = calculateResult(firstNumber, Number(display), operator)
        setDisplay(String(result))
        setFirstNumber(result)
      }

      setOperator(button)
      setWaitingForNewNumber(true)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-105 bg-zinc-700 overflow-hidden">
        <div className="h-24 bg-gray-500 text-white text-6xl flex items-end justify-end px-4 pb-2 overflow-hidden">
          {display}
        </div>

        <div className="grid grid-cols-4">
          {buttons.flat().map((button, index) => {
            const topButton = ["AC", "+/-", "%"].includes(button)
            const operatorButton = ["÷", "x", "-", "+", "="].includes(button)
            const zeroButton = button === "0"

            return (
              <button
                key={index}
                onClick={() => press(button)}
                className={`
                  h-24 text-3xl border border-gray-500
                  ${topButton ? "bg-gray-200 text-black" : ""}
                  ${operatorButton ? "bg-orange-500 text-white" : ""}
                  ${!topButton && !operatorButton ? "bg-gray-400 text-white" : ""}
                  ${zeroButton ? "col-span-2" : ""}
                `}
              >
                {button}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}