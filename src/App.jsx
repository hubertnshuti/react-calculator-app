import { useState } from "react"

export default function App() {

  const [text,setText] = useState("0")
  const [a,setA] = useState(null)
  const [op,setOp] = useState("")

  const calc = (x,y) => {
    if(op === "+") return x + y
    if(op === "-") return x - y
    if(op === "x") return x * y
    if(op === "÷") return x / y
  }

  const press = (b) => {

    if(!isNaN(b)){
      if(text === "0") setText(b)
      else setText(text + b)
    }

    else if(b === "AC"){
      setText("0")
      setA(null)
      setOp("")
    }

    else if(b === "="){
      if(a !== null){
        const r = calc(a, Number(text))
        setText(String(r))
        setA(null)
      }
    }

    else{
      setA(Number(text))
      setOp(b)
      setText("0")
    }
  }

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">

      <div className="bg-gray-300 w-[300px] p-2">

        <div className="bg-gray-500 text-white text-5xl text-right p-3 mb-3">
          {text}
        </div>

        <div className="grid grid-cols-4 gap-1">

          <button className="p-4 bg-gray-200 border" onClick={()=>press("AC")}>AC</button>
          <button className="p-4 bg-gray-200 border">+/-</button>
          <button className="p-4 bg-gray-200 border">%</button>
          <button className="p-4 bg-orange-400 text-white border" onClick={()=>press("÷")}>÷</button>

          <button className="p-4 bg-gray-200 border" onClick={()=>press("7")}>7</button>
          <button className="p-4 bg-gray-200 border" onClick={()=>press("8")}>8</button>
          <button className="p-4 bg-gray-200 border" onClick={()=>press("9")}>9</button>
          <button className="p-4 bg-orange-400 text-white border" onClick={()=>press("x")}>x</button>

          <button className="p-4 bg-gray-200 border" onClick={()=>press("4")}>4</button>
          <button className="p-4 bg-gray-200 border" onClick={()=>press("5")}>5</button>

          <button className="p-4 bg-orange-400 text-white border" onClick={()=>press("-")}>-</button>

          <button className="p-4 bg-gray-200 border" onClick={()=>press("1")}>1</button>
          <button className="p-4 bg-gray-200 border" onClick={()=>press("2")}>2</button>

          <button className="p-4 bg-orange-400 text-white border" onClick={()=>press("+")}>+</button>

          <button className="p-4 bg-gray-200 border col-span-2" onClick={()=>press("0")}>0</button>

          <button className="p-4 bg-orange-500 text-white border" onClick={()=>press("=")}>=</button>

        </div>

      </div>

    </div>
  )
}