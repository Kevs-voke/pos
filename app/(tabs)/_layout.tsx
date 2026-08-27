import { Redirect, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useCartStore } from '../../store/cartStore';
import { useAuth } from '../../context/AuthContext';

export default function TabsLayout() {
    const { session, loading } = useAuth();

    const cartCount = useCartStore((state) =>
        state.items.reduce((sum, item) => sum + item.quantity, 0)
    );

    if (loading) return null;

    if (!session) return <Redirect href="/(auth)/login" />;

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarLabelStyle: {
                    fontWeight: '700',
                    fontSize: 13,
                },
                tabBarStyle: {
                    backgroundColor: '#ff5a0a',
                    height: 70,
                    paddingBottom: 8,
                },
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#ffd8bd',
            }}
        >
            <Tabs.Screen
                name="products"
                options={{
                    title: 'Products',
                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            name={focused ? 'bag-handle' : 'bag-handle-outline'}
                            size={26}
                            color={focused ? '#000000' : '#ffd8bd'}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="carts"
                options={{
                    title: 'Cart',
                    tabBarBadge: cartCount > 0 ? cartCount : undefined,
                    tabBarBadgeStyle: {
                        backgroundColor: '#057',
                        color: '#fff',
                        fontSize: 11,
                        fontWeight: '700',
                    },
                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            name={focused ? 'basket' : 'basket-outline'}
                            size={26}
                            color={focused ? '#000000' : '#ffd8bd'}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="sales"
                options={{
                    title: 'Sales',
                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            name={focused ? 'receipt' : 'receipt-outline'}
                            size={26}
                            color={focused ? '#000000' : '#ffd8bd'}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}