
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '../redux/features/counter/CounterSlice';

const Count = () => {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch();

  return (
    <div className='mx-auto justify-center flex items-center h-screen'>
<div>
          <button className='border bg-red-400 py-1 px-3' onClick={() => dispatch(increment())}>Increment</button>
      <h2 className='text-center text-3xl py-3'>{count}</h2>
      <button className='border bg-green-500 py-1 px-3' onClick={() => dispatch(decrement())}>Decrement</button>
</div>
    </div>
  )
}

export default Count
