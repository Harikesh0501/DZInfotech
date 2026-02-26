import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    submissions: [],
};

const formSlice = createSlice({
    name: 'form',
    initialState,
    reducers: {
        addSubmission: (state, action) => {
            state.submissions.push(action.payload);
        },
        updateSubmission: (state, action) => {
            const index = state.submissions.findIndex(s => s.id === action.payload.id);
            if (index !== -1) {
                state.submissions[index] = action.payload;
            }
        },
        deleteSubmission: (state, action) => {
            state.submissions = state.submissions.filter(s => s.id !== action.payload);
        },
    },
});

export const { addSubmission, updateSubmission, deleteSubmission } = formSlice.actions;

export default formSlice.reducer;
