import { Slot } from 'expo-router';
import { useState } from 'react';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import {
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';
import { AuthProvider } from '../context/AuthContext';

function AppLayout() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Image source={require('../assets/android-icon-foreground.png')} style={styles.logo} />
        <Text style={styles.appName}>Lex WholeSale</Text>
      </View>
      <View style={styles.content}>
        <Slot />
      </View>
    </View>
  );
}

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    backgroundColor: '#ff5a0a',
    paddingHorizontal: 16,
    paddingBottom: 12,

    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 36,
    height: 36,
    marginRight: 10,
  },

  appName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
  },

  content: {
    flex: 1,
  },
});