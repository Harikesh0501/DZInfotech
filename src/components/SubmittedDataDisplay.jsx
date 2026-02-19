import React from 'react';
import { useSelector } from 'react-redux';

const SubmittedDataDisplay = () => {
    const submittedData = useSelector((state) => state.form.submittedData);

    if (!submittedData) {
        return null;
    }

    const { employee, educationList } = submittedData;

    return (
        <div className="mt-10 bg-green-50 border border-green-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-green-800 mb-4 border-b pb-2">Submitted Data</h2>

            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Employee Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <p><span className="font-medium text-gray-600">First Name:</span> {employee.firstName}</p>
                    <p><span className="font-medium text-gray-600">Last Name:</span> {employee.lastName}</p>
                    <p><span className="font-medium text-gray-600">Email:</span> {employee.email}</p>
                    <p><span className="font-medium text-gray-600">Phone:</span> {employee.phone}</p>
                    <p className="md:col-span-2"><span className="font-medium text-gray-600">Address:</span> {employee.address}</p>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Education History</h3>
                {educationList.length > 0 ? (
                    <ul className="space-y-3">
                        {educationList.map((edu, index) => (
                            <li key={index} className="bg-white p-3 rounded border border-green-100 flex flex-col md:flex-row md:justify-between text-sm">
                                <span><strong>{edu.degree}</strong> from {edu.university}</span>
                                <span className="text-gray-500">Graduated: {edu.graduationYear}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500 italic">No education details provided.</p>
                )}
            </div>
        </div>
    );
};

export default SubmittedDataDisplay;
