export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

export type FieldType = 'text' | 'email' | 'tel' | 'number';

export interface ValidationRule {
    required?: string | boolean;
    pattern?: {
        value: RegExp;
        message: string;
    };
    minLength?: {
        value: number;
        message: string;
    };
    maxLength?: {
        value: number;
        message: string;
    };
}

export interface FormFieldConfig {
    name: keyof Omit<User, 'id'>;
    label: string;
    type: FieldType;
    placeholder?: string;
    validation?: ValidationRule;
}
