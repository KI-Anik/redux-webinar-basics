import Count from "./Count";
import Button from "./Button"

export default function Counter({count, onIncrement, onDecrement}) {

    return (
        <div className="p-4 bg-white shadow flex flex-col items-center space-y-5">
            <Count count={count} />

            <div className="flex space-x-4 ">
                <Button handler={onIncrement}>Increment</Button>
                <Button handler={onDecrement} type={"danger"}>Decrement</Button>
            </div>
        </div>
    )
}