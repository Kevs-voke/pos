import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function Index() {
    const { session, loading } = useAuth();

    if (loading) return null;

    return session
        ? <Redirect href="/products" />
        : <Redirect href="/(auth)/login" />;
}