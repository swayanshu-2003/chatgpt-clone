import api from '@/api/axios';
import { useAuth } from '@/hooks/auth/useAuth';
import { usePathname, useRouter } from 'expo-router';

import * as SecureStore from 'expo-secure-store';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface AuthContextType {
    authToken: string | null;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<{ success: boolean; token?: any; error?: any }>;
    signUp: (email: string, password: string) => Promise<any>;
    signOut: () => Promise<void>;
    chatList: any
    setChatList: any
    refreshChats: any
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
    const [authToken, setAuthToken] = useState<string | null>(null);
    const [chatList, setChatList] = useState<any[]>([]);
    const [loadingInitial, setLoadingInitial] = useState(true);
    const authApi = useAuth();
    const router = useRouter();
    const pathname = usePathname()
    useEffect(() => {
        const loadToken = async () => {
            try {
                const storedToken = await SecureStore.getItemAsync('authToken');
                if (storedToken) {
                    setAuthToken(storedToken);
                }
            } catch (error) {
                console.error('Failed to load token from SecureStore', error);
            } finally {
                setLoadingInitial(false);
            }
        };
        loadToken();
    }, []);

    useEffect(() => {
        if (loadingInitial) return;

        if (!authToken && pathname.startsWith("/(auth)")) {
            router.replace("/"); // logged out → force login page
        } else if (authToken && !pathname.startsWith("/(auth)")) {
            router.replace("/(auth)/(drawer)/(chat)/new"); // logged in → home page
        }
    }, [authToken, loadingInitial]);

    const signIn = async (email: string, password: string) => {
        const result = await authApi.login(email, password);
        // console.log(result)
        // if (result.success) {
        //     setAuthToken(result.token);
        // }
        return result;
    };

    const signOut = async () => {
        await authApi.logout();
        setAuthToken(null);
        router.replace('/login')
    };

    const refreshChats = useCallback(async () => {
        try {
            const res = await api.get(`/assistant/chats/list`);
            if (res.status == 200) {
                setChatList(res.data);
            }
        } catch (err) {
            console.error("Failed to fetch chats", err);
        }
    }, []);

    const contextValue = {
        authToken,
        loading: authApi.loading,
        error: authApi.error,
        login: signIn,
        signUp: authApi.signUp,
        signOut,
        chatList,
        setChatList,
        refreshChats
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {loadingInitial ? null : children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    return useContext(AuthContext);
};