import React from 'react';
import type { User } from '../types/user';
import { Button } from './common/Button';
import { Edit2, Trash2 } from 'lucide-react';
import { Card, CardContent } from './common/Card';

interface UserListProps {
    users: User[];
    onEdit: (user: User) => void;
    onDelete: (user: User) => void;
    isLoading: boolean;
}

export const UserList: React.FC<UserListProps> = ({
    users,
    onEdit,
    onDelete,
    isLoading,
}) => {
    if (isLoading && users.length === 0) {
        return (
            <div className="flex justify-center p-8">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-primary)] border-t-transparent"></div>
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="text-center p-8 text-gray-500">
                No users found. Create one to get started.
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {users.map((user, index) => (
                <Card
                    key={user.id}
                    className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                    <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                                    {user.firstName} {user.lastName}
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{user.phone}</p>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end gap-2">
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => onEdit(user)}
                                aria-label="Edit user"
                            >
                                <Edit2 className="h-4 w-4 mr-1" /> Edit
                            </Button>
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={() => onDelete(user)}
                                aria-label="Delete user"
                            >
                                <Trash2 className="h-4 w-4 mr-1" /> Delete
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
