import { useState } from "react"
import Counter from "./components/Counter"
import Stats from "./components/Stats"
import initialCounters from "./data/initialCounters"

function App() {
  const [counters, setCounters] = useState(initialCounters)

  const handleIncrement = (counterId) => {
    const updatedCounters = counters.map((counter) => {
      if (counter.id === counterId) {
        return {
          ...counter,
          value: counter.value + 1
        }
      }
      return counter
    })
    setCounters(updatedCounters)
  }

  const handleDecrement = (counterId) => {
    const updatedCounters = counters.map(counter => {
      if (counter.id === counterId) {
        return {
          ...counter,
          value: counter.value - 1
        }
      }
      return counter
    })
    setCounters(updatedCounters)
  }

  const totalCount = counters.reduce((sum, current) => {
    return sum + current.value
  }, 0)

  return (
    <div className="w-screen h-screen bg-gray-100 text-slate-700 p-10">
      <h1 className="max-w-md mx-auto text-center font-bold text-2xl">
        Simple Counter Applicaton
      </h1>

      <div className="max-w-md mx-auto flex flex-col justify-center items-center space-y-5 mt-5">
        {
          counters.map((counter) => <Counter
            key={counter.id}
            count={counter.value}
            onIncrement={() => handleIncrement(counter.id)}
            onDecrement={() => handleDecrement(counter.id)}
          ></Counter>)
        }
        <Stats totalCount={totalCount} />
      </div>
    </div>
  )
}

export default App
