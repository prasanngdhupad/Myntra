import { configureStore } from "@reduxjs/toolkit";
import myntraReducer from '../features/MyntraSlice'

const store=configureStore({
    reducer:{
        myntra:myntraReducer
    }
})

export default store;