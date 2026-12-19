import { useAppDispatch } from '../redux/hooks'
import { decrement } from '../redux/slices/counterSlice'

function Chat() {
    const dispatch = useAppDispatch()
  return (
    <div className="p-4 h-50 justify-center items-center flex">
        <h1 className="text-2xl font-bold text-blue-500">Chat</h1>
                <button 
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() => dispatch(decrement())}
                >
                    Decrement Counter
                </button> 

        </div>  )
}

export default Chat