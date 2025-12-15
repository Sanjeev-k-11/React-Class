import { createSlice } from '@reduxjs/toolkit';

const ConterSlice = createSlice({
    name: "CounterExam",
    initialState: { count: 0 },
    reducers: {
        increment: (state) => { state.count += 1; },
        decrement: (state) => { state.count -= 1; },
        reset: (state) => { state.count = 0; }
         
    }
});

export const { increment, decrement, reset } = ConterSlice.actions;

export default ConterSlice.reducer;
