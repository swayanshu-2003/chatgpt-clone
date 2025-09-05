import api from '@/api/axios';
import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';

export const useAuth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (email: string, password: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.post('/auth/login', { email, password });
            console.log(response?.data)
            const { token } = response.data;
            await SecureStore.setItemAsync('authToken', token);
            return { success: true, token };
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (email: string, password: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.post('/auth/signup', { email, password });
            // const { token } = response.data;
            // await SecureStore.setItemAsync('authToken', token);
            return { success: true };
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        await api.post('/auth/logout');
        await SecureStore.deleteItemAsync('authToken');
    };

    return { login, signUp, logout, loading, error };
};