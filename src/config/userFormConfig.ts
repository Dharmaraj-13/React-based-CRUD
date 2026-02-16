import type { FormFieldConfig } from '../types/user';

export const userFormConfig: FormFieldConfig[] = [
    {
        name: 'firstName',
        label: 'First Name',
        type: 'text',
        placeholder: 'e.g. Alex',
        validation: {
            required: 'Please enter a first name',
        },
    },
    {
        name: 'lastName',
        label: 'Last Name',
        type: 'text',
        placeholder: 'e.g. Riviera',
        validation: {
            required: 'Please enter a last name',
        },
    },
    {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'e.g. alex@company.com',
        validation: {
            required: 'We need an email address to contact them',
            pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'That doesn\'t look like a valid email',
            },
        },
    },
    {
        name: 'phone',
        label: 'Phone Number',
        type: 'tel',
        placeholder: 'e.g. 5550123456',
        validation: {
            required: 'A phone number is required',
            pattern: {
                value: /^[0-9]+$/,
                message: 'Numbers only, please',
            },
            minLength: {
                value: 10,
                message: 'Should be at least 10 digits',
            },
        },
    },
];
