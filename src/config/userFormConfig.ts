import type { FormFieldConfig } from '../types/user';

export const userFormConfig: FormFieldConfig[] = [
    {
        name: 'firstName',
        label: 'First Name',
        type: 'text',
        placeholder: 'Enter first name',
        validation: {
            required: 'First Name is required',
        },
    },
    {
        name: 'lastName',
        label: 'Last Name',
        type: 'text',
        placeholder: 'Enter last name',
        validation: {
            required: 'Last Name is required',
        },
    },
    {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'Enter email address',
        validation: {
            required: 'Email is required',
            pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
            },
        },
    },
    {
        name: 'phone',
        label: 'Phone Number',
        type: 'tel',
        placeholder: 'Enter phone number',
        validation: {
            required: 'Phone number is required',
            pattern: {
                value: /^[0-9]+$/,
                message: 'Phone number must be numeric',
            },
            minLength: {
                value: 10,
                message: 'Phone number must be at least 10 digits',
            },
        },
    },
];
