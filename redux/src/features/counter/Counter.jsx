import React from "react";
import { useSelector, useDispatch } from 'react-redux';
import {increment, decrement, fetchRandomNumber, reset} from './counterSlice';

export function Counter() {
    const count = useSelector((state) => state.counter.value);
    const status = useSelector((state) => state.counter.status);
    const dispatch = useDispatch();

    return (
        <div style={{ textAlign: 'center', marginTop: '20px'}}>
            <h2>Redux COunter Example</h2>
            <h3>{status === 'loading' ? 'Loading...' : count}</h3>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
            <button onClick={() => dispatch(reset())}>Reset</button>
            <button onClick={() => dispatch(fetchRandomNumber())}>Fetch Random Number</button>
            {status === 'failed' && <p>Error fetching random number.</p>}
        </div>
    )
}