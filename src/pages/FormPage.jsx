import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createSubmissionApi } from '../services/api';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';

const schema = yup.object().shape({
    firstName: yup.string().required('First name is required'),
    lastName: yup.string().required('Last name is required'),
    email: yup.string().email('Invalid email format').required('Email is required'),
    phone: yup
        .string()
        .matches(/^\d{10}$/, 'Phone number must be exactly 10 digits')
        .required('Phone number is required'),
    address: yup.string().required('Address is required'),
    degree: yup.string().required('Degree is required'),
    university: yup.string().required('University is required'),
    graduationYear: yup
        .number()
        .typeError('Graduation year must be a number')
        .min(1950, 'Invalid year')
        .max(new Date().getFullYear() + 5, 'Invalid year')
        .required('Graduation year is required'),
});

const FormPage = () => {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            address: '',
            degree: '',
            university: '',
            graduationYear: '',
        },
    });

    const mutation = useMutation({
        mutationFn: createSubmissionApi,
        onSuccess: () => {
            reset();
            navigate('/table');
        },
    });

    const onSubmit = (data) => {
        mutation.mutate(data);
    };

    return (
        <div className="bg-white shadow rounded-lg overflow-hidden max-w-3xl mx-auto mt-6">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Application Form</h3>
            </div>
            <div className="px-4 py-5 sm:p-6">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">

                        <InputField
                            label="First Name"
                            name="firstName"
                            placeholder="John"
                            register={register}
                            error={errors.firstName}
                        />

                        <InputField
                            label="Last Name"
                            name="lastName"
                            placeholder="Doe"
                            register={register}
                            error={errors.lastName}
                        />

                        <InputField
                            label="Email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            register={register}
                            error={errors.email}
                        />

                        <InputField
                            label="Phone Number"
                            name="phone"
                            type="tel"
                            placeholder="1234567890"
                            register={register}
                            error={errors.phone}
                        />

                        <div className="sm:col-span-2">
                            <InputField
                                label="Address"
                                name="address"
                                as="textarea"
                                rows={3}
                                placeholder="123 Main St..."
                                register={register}
                                error={errors.address}
                            />
                        </div>

                        <h4 className="sm:col-span-2 text-md font-medium text-slate-800 border-b pb-2 mt-4">
                            Education Details
                        </h4>

                        <InputField
                            label="Degree"
                            name="degree"
                            placeholder="B.Sc. Computer Science"
                            register={register}
                            error={errors.degree}
                        />

                        <InputField
                            label="University"
                            name="university"
                            placeholder="State University"
                            register={register}
                            error={errors.university}
                        />

                        <InputField
                            label="Graduation Year"
                            name="graduationYear"
                            type="number"
                            placeholder="2024"
                            register={register}
                            error={errors.graduationYear}
                        />
                    </div>

                    <div className="mt-8 flex justify-end gap-3 border-t pt-5">
                        <Button type="button" variant="secondary" onClick={() => reset()}>
                            Clear Form
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={mutation.isPending}
                        >
                            {mutation.isPending ? 'Submitting...' : 'Submit Application'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormPage;
