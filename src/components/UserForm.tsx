import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { User } from '../types/user';
import { userFormConfig } from '../config/userFormConfig';
import { Input } from './common/Input';
import { Button } from './common/Button';

interface UserFormProps {
    initialData?: User | null;
    onSubmit: (data: Omit<User, 'id'>) => Promise<void>;
    onCancel: () => void;
    isLoading?: boolean;
}

export const UserForm: React.FC<UserFormProps> = ({
    initialData,
    onSubmit,
    onCancel,
    isLoading,
}) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<Omit<User, 'id'>>({
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
        },
    });

    useEffect(() => {
        if (initialData) {
            reset(initialData);
        } else {
            reset({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
            });
        }
    }, [initialData, reset]);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                {userFormConfig.map((field) => (
                    <Input
                        key={field.name}
                        label={field.label}
                        type={field.type}
                        placeholder={field.placeholder}
                        error={errors[field.name]?.message as string}
                        {...register(field.name, field.validation)}
                        className="w-full"
                    />
                ))}
            </div>
            <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading}>
                    Cancel
                </Button>
                <Button type="submit" isLoading={isLoading}>
                    {initialData ? 'Update User' : 'Create User'}
                </Button>
            </div>
        </form>
    );
};
