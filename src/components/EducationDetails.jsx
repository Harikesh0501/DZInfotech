import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateEducationField, addEducation, removeEducation } from '../features/formSlice';
import { Plus, Minus } from 'lucide-react';

const EducationDetails = () => {
    const dispatch = useDispatch();
    const currentEducation = useSelector((state) => state.form.currentEducation);
    const educationList = useSelector((state) => state.form.educationList);

    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch(updateEducationField({ field: name, value }));
    };

    const handleAdd = () => {
        if (currentEducation.degree && currentEducation.university && currentEducation.graduationYear) {
            dispatch(addEducation());
        } else {
            alert('Please fill all education fields');
        }
    };

    const handleRemove = (index) => {
        dispatch(removeEducation(index));
    };

    return (
        <div className="border border-gray-300 rounded-lg p-6 mb-6 relative">
            <h2 className="text-xl font-semibold mb-4 text-gray-700 absolute -top-3 left-4 bg-white px-2">Education Details</h2>

            {/* List of added education */}
            {educationList.length > 0 && (
                <div className="mb-6 space-y-4">
                    {educationList.map((edu, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded border border-gray-200 text-sm flex justify-between items-start">
                            <div>
                                <p><strong>Degree:</strong> {edu.degree}</p>
                                <p><strong>University:</strong> {edu.university}</p>
                                <p><strong>Year:</strong> {edu.graduationYear}</p>
                            </div>
                            <button
                                onClick={() => handleRemove(index)}
                                className="text-red-500 hover:text-red-700 p-1 border border-red-500 rounded"
                                aria-label="Remove"
                            >
                                <Minus size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            )}


            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 items-end">
                <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Degree / Qualification</label>
                    <input
                        type="text"
                        name="degree"
                        value={currentEducation.degree}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-400 focus:border-blue-500 outline-none py-1 transition-colors"
                        placeholder=""
                    />
                </div>
                <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">University</label>
                    <input
                        type="text"
                        name="university"
                        value={currentEducation.university}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-400 focus:border-blue-500 outline-none py-1 transition-colors"
                        placeholder=""
                    />
                </div>
                <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Year of Graduation</label>
                    <input
                        type="text"
                        name="graduationYear"
                        value={currentEducation.graduationYear}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-400 focus:border-blue-500 outline-none py-1 transition-colors"
                        placeholder=""
                    />
                </div>
                <div className="md:col-span-1 flex justify-end">
                    <button
                        onClick={handleAdd}
                        className="p-2 border-2 border-gray-800 rounded hover:bg-gray-100 transition-colors"
                        aria-label="Add Education"
                    >
                        <Plus size={24} color="black" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EducationDetails;
