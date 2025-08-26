import { createSlice } from "@reduxjs/toolkit";
import initialCounters from "../../data/initialCounters";

const countersSlice = createSlice({
    name: 'counters',
    initialState: initialCounters,
    reducers: {
        increment: (state, action) => {
            console.log('prev state', state);
            const index = state.findIndex((c) => c.id === action.payload)
            state[index].value++;
            console.log('final state', state);
        },
        decrement: (state, action) => {
            const index = state.findIndex((c) => c.id === action.payload)
            state[index].value--
        }
    }
})

export default countersSlice.reducer

export const { increment, decrement } = countersSlice.actions