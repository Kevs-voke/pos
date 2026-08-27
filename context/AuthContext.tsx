import { useContext, createContext, useState, useEffect, ReactNode } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { account } from '../lib/appwrite';

type AuthContextType = {
    session: boolean;
    user: any | null;
    loading: boolean;
    signin: (email: string, password: string) => Promise<void>;
    signout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [loading, setLoading] = useState(true);
    const [session, setSession] = useState(false);
    const [user, setUser] = useState<any | null>(null);

    useEffect(() => {
        const restoreSession = async () => {
            try {
                const currentUser = await account.get();
                setUser(currentUser);
                setSession(true);
            } catch {
                setSession(false);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        restoreSession();
    }, []);

    const signin = async (email: string, password: string) => {
        await account.createEmailPasswordSession({ email, password });
        const currentUser = await account.get();
        setUser(currentUser);
        setSession(true);
    };

    const signout = async () => {
        await account.deleteSession({ sessionId: 'current' });
        setUser(null);
        setSession(false);
    };

    const contextData: AuthContextType = { session, user, loading, signin, signout };

    return (
        <AuthContext.Provider value={contextData}>
            {loading ? (
                <SafeAreaView>
                    <Text>Loading..</Text>
                </SafeAreaView>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
};

const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
};

export { useAuth, AuthContext, AuthProvider };