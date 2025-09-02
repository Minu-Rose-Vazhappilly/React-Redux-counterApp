import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    //name of the slice
    name:'counter',
    initialState:{
        //state is stored here
        count:0
    },
    reducers:{
        //actions are stored here
        increment:(state)=>{
            state.count += 1
        },
        decrement:(state)=>{
            state.count -= 1
        },
        reset:(state)=>{
            return {...state,count:0}
            //cannot assign directly 0 because it may affect immutable property
        },
        incrementByAmount:(state,actionByCounter)=>{
            state.count += actionByCounter.payload
        }
    }
})

//counterSlice returned actions and reducer

export const {increment,decrement,reset,incrementByAmount} = counterSlice.actions
export default counterSlice.reducer