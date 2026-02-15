import { useState, useEffect, useCallback } from 'react';
import type { User } from '../types/user';
import * as api from '../services/api';

export const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await api.getUsers();
            setUsers(data);
        } catch (err) {
            setError('Failed to fetch users');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createUser = async (user: Omit<User, 'id'>) => {
        setIsLoading(true);
        try {
            const newUser = await api.createUser(user);
            setUsers((prev) => [...prev, newUser]);
            return newUser;
        } catch (err) {
            setError('Failed to create user');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const updateUser = async (id: string, user: Partial<User>) => {
        setIsLoading(true);
        try {
            const updatedUser = await api.updateUser(id, user);
            setUsers((prev) => prev.map((u) => (u.id === id ? updatedUser : u)));
            return updatedUser;
        } catch (err) {
            setError('Failed to update user');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const deleteUser = async (id: string) => {
        setIsLoading(true);
        try {
            await api.deleteUser(id);
            setUsers((prev) => prev.filter((u) => u.id !== id));
        } catch (err) {
            setError('Failed to delete user');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return { users, isLoading, error, fetchUsers, createUser, updateUser, deleteUser };
};
