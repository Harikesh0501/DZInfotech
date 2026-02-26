import { store } from '../store';
import { addSubmission, updateSubmission, deleteSubmission } from '../features/formSlice';
import { v4 as uuidv4 } from 'uuid';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchSubmissions = async () => {
    await delay(500);
    return store.getState().form.submissions;
};

export const createSubmissionApi = async (data) => {
    await delay(500);
    const newSubmission = { ...data, id: uuidv4(), createdAt: new Date().toISOString() };
    store.dispatch(addSubmission(newSubmission));
    return newSubmission;
};

export const updateSubmissionApi = async (data) => {
    await delay(500);
    store.dispatch(updateSubmission(data));
    return data;
};

export const deleteSubmissionApi = async (id) => {
    await delay(500);
    store.dispatch(deleteSubmission(id));
    return id;
};
