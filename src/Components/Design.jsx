import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../redux/counterSlice'

function Design() {
   const {count} = useSelector(state=>state.counterReducer)
   const dispatch = useDispatch()
   const inputRef = useRef()
   const handleAmount = ()=>{
    if(inputRef.current.value){
        dispatch(incrementByAmount(+inputRef.current.value))
    }else{
        alert("Input valid number")
    }
    
   }
  return (
    <div className='mt-5'>
        <h1 className='text-center text-light'>Counter App</h1> 
        <div className='m-5 border rounded p-5' style={{display:"flex",justifyContent:"center"}}>
        <div style={{display:"flex",alugnItems:"center",justifyContent:"center",flexDirection:"column"}}>
            
            <h1 className='text-center text-danger' style={{fontSize:"100px"}}>{count}</h1>
            <div className='mt-5'>
                <button onClick={()=>dispatch(increment())} className='btn btn-success'>Increment</button>
                <button onClick={()=>dispatch(decrement())} className='btn btn-warning ms-2'>Decrement</button>
                <button onClick={()=>dispatch(reset())} className='btn btn-primary ms-2'>Reset</button>
            </div>
            <div className='d-flex mt-4'>
                <input ref={inputRef} type="text" className='form-control' />
                <button onClick={handleAmount} className='btn btn-primary ms-3'>Increment By Amount</button>
            </div>
        </div>
    </div></div>
  )
}

export default Design