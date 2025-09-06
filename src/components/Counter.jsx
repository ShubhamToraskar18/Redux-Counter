import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../features/countSlice.js'
import './counter.css';

function Counter() {
    const counting = useSelector((state) => state.counter.count)
    const dispatch = useDispatch();


    const handleIncrement = () => {
        dispatch(increment());
    }


    const handledecrement = () => {
        dispatch(decrement());
    }



  return (
    <div>
        <div id="counter-box">
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handledecrement}>Decrement</button>
        </div>   
    </div>
  );
}

export default Counter
