import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    employee: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
    },
    educationList: [],
    currentEducation: {
        degree: '',
        university: '',
        graduationYear: '',
    },
    submittedData: null,
};

const formSlice = createSlice({
    name: 'form',
    initialState,
    reducers: {
        updateEmployeeField: (state, action) => {
            const { field, value } = action.payload;
            state.employee[field] = value;
        },
        updateEducationField: (state, action) => {
            const { field, value } = action.payload;
            state.currentEducation[field] = value;
        },
        addEducation: (state) => {
            state.educationList.push(state.currentEducation);
            state.currentEducation = {
                degree: '',
                university: '',
                graduationYear: '',
            };
        },
        removeEducation: (state, action) => {
            state.educationList.splice(action.payload, 1);
        },
        setSubmittedData: (state, action) => {
            state.submittedData = action.payload;
        },
        resetForm: (state) => {
            // Keep duplicate of submittedData if we want it to persist across resets,
            // but here we just reset the form fields.
            // We need to ensure we don't wipe submittedData if we reset the form input fields.
            // The easiest way is to spread initialState but keep submittedData.
            return {
                ...initialState,
                submittedData: state.submittedData // Preserve submitted data
            };
        },
    },
});

export const { updateEmployeeField, updateEducationField, addEducation, removeEducation, setSubmittedData, resetForm } = formSlice.actions;

export default formSlice.reducer;
