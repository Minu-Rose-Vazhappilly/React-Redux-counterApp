import { configureStore } from "@reduxjs/toolkit";
import counterSliceReducer from './counterSlice' 

//data store of redux
const counterStorage = configureStore({
    reducer:{
        //state updating reducer
        counterReducer : counterSliceReducer
    }
})
 export default counterStorage