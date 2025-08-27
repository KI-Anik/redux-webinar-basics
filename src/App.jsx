import Counter from "./components/Counter"
import Stats from "./components/Stats"
import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "./features/counters/countersSlice"

function App() {
  const counters = useSelector(state => state.counters)
  const dispatch = useDispatch()

  const handleIncrement = (counterId) => {
    dispatch(increment(counterId))
  }

  const handleDecrement = (counterId) => {
    dispatch(decrement(counterId))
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
