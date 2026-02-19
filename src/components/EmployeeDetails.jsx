import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateEmployeeField } from '../features/formSlice';

const EmployeeDetails = ({ errors }) => {
    const dispatch = useDispatch();
    const employee = useSelector((state) => state.form.employee);

    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === 'firstName' || name === 'lastName') {
            value = value.charAt(0).toUpperCase() + value.slice(1);
        }

        if (name === 'phone') {
            // Only allow numbers and max 10 digits
            const numericValue = value.replace(/\D/g, '');
            if (numericValue.length <= 10) {
                value = numericValue;
            } else {
                return; // Ignore input if more than 10 digits
            }
        }

        dispatch(updateEmployeeField({ field: name, value }));
    };

    return (
        <div className="border border-gray-300 rounded-lg p-6 mb-6 relative">
            <h2 className="text-xl font-semibold mb-4 text-gray-700 absolute -top-3 left-4 bg-white px-2">Employee details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                    <input
                        type="text"
                        name="firstName"
                        value={employee.firstName}
                        onChange={handleChange}
                        className={`w-full border-b-2 ${errors.firstName ? 'border-red-500' : 'border-gray-400'} focus:border-blue-500 outline-none py-1 transition-colors`}
                        placeholder=""
                    />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                    <input
                        type="text"
                        name="lastName"
                        value={employee.lastName}
                        onChange={handleChange}
                        className={`w-full border-b-2 ${errors.lastName ? 'border-red-500' : 'border-gray-400'} focus:border-blue-500 outline-none py-1 transition-colors`}
                        placeholder=""
                    />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={employee.email}
                        onChange={handleChange}
                        className={`w-full border-b-2 ${errors.email ? 'border-red-500' : 'border-gray-400'} focus:border-blue-500 outline-none py-1 transition-colors`}
                        placeholder=""
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                        type="tel"
                        name="phone"
                        value={employee.phone}
                        onChange={handleChange}
                        className={`w-full border-b-2 ${errors.phone ? 'border-red-500' : 'border-gray-400'} focus:border-blue-500 outline-none py-1 transition-colors`}
                        placeholder=""
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea
                        name="address"
                        value={employee.address}
                        onChange={handleChange}
                        className={`w-full border-b-2 ${errors.address ? 'border-red-500' : 'border-gray-400'} focus:border-blue-500 outline-none py-1 transition-colors resize-none`}
                        rows="1"
                        placeholder=""
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetails;
