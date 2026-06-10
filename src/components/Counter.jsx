import {useState} from 'react';
import './Counter.css'

function Counter(){
    const[count, setCount] = useState(0);

return(
    <div>
        <h1>Counter</h1>
        <h1>{count}</h1>
    <button className="custom-button" onClick={() => setCount(count + 1)}> Increment </button>
    <button className="custom-button" onClick={() => setCount(count - 1)}> Decrement </button>
    <button className="custom-button" onClick={() => setCount(0)}> Reset </button>
    </div>
);
}

export default Counter;