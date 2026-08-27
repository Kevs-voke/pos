import React, { useState } from 'react';
import {
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, router } from 'expo-router';

import loginBg from '../../assets/loginBg.jpg';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const [isUsernameFocused, setIsUsernameFocused] = useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);

    const { session, signin } = useAuth();
    const handleSubmit = async () => {
        try {
            await signin(username, password);
            router.replace('/products');
        } catch (e) {
            setError('Invalid email or password');
        }
    };
    if (session) return <Redirect href="/products" />;
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >

                <ImageBackground
                    source={loginBg}
                    style={styles.hero}
                    resizeMode="cover"
                />


                <View style={styles.loginCard}>

                    <Text style={styles.title}>Login to POS</Text>

                    <Text style={styles.subtitle}>
                        Welcome back! Please sign in to continue.
                    </Text>


                    <View
                        style={[
                            styles.inputContainer,
                            isUsernameFocused && styles.inputContainerFocused,
                        ]}
                    >
                        <Ionicons
                            name={isUsernameFocused ? 'person' : 'person-outline'}
                            size={20}
                            color="#4b5563"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Username"
                            placeholderTextColor="#8b8f98"
                            autoCapitalize="none"
                            value={username}
                            onChangeText={setUsername}
                            onFocus={() => setIsUsernameFocused(true)}
                            onBlur={() => setIsUsernameFocused(false)}
                        />
                    </View>


                    <View
                        style={[
                            styles.inputContainer,
                            isPasswordFocused && styles.inputContainerFocused,
                        ]}
                    >
                        <Ionicons
                            name={isPasswordFocused ? 'lock-closed' : 'lock-closed-outline'}
                            size={20}
                            color="#4b5563"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#8b8f98"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                            onFocus={() => setIsPasswordFocused(true)}
                            onBlur={() => setIsPasswordFocused(false)}
                        />

                        <Pressable
                            onPress={() => setShowPassword(!showPassword)}
                            hitSlop={8}
                        >
                            <Ionicons
                                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                size={20}
                                color="#4b5563"
                            />
                        </Pressable>
                    </View>


                    <View style={styles.options}>

                        <Pressable
                            style={styles.rememberContainer}
                            onPress={() => setRememberMe(!rememberMe)}
                            hitSlop={6}
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    rememberMe && styles.checkboxChecked,
                                ]}
                            >
                                {rememberMe && (
                                    <Ionicons
                                        name="checkmark"
                                        size={14}
                                        color="#fff"
                                    />
                                )}
                            </View>

                            <Text style={styles.rememberText}>
                                Remember me
                            </Text>
                        </Pressable>

                        <Pressable hitSlop={6}>
                            <Text style={styles.forgot}>
                                Forgot password?
                            </Text>
                        </Pressable>

                    </View>
                    {error ? <Text style={styles.errorText}>{error}</Text> : null}
                    <Pressable
                        onPress={handleSubmit}
                        style={({ pressed }) => [
                            styles.loginButton,
                            pressed && styles.loginButtonPressed,
                        ]}
                    >
                        <Ionicons
                            name="log-in-outline"
                            size={22}
                            color="#fff"
                        />

                        <Text style={styles.loginText}>
                            Login
                        </Text>
                    </Pressable>


                    <View style={styles.secureContainer}>
                        <View style={styles.line} />

                        <View style={styles.secureContent}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={16}
                                color="#5b6170"
                            />

                            <Text style={styles.secureText}>
                                Secure Login
                            </Text>
                        </View>

                        <View style={styles.line} />
                    </View>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    hero: {
        flex: 0.85,
        width: '100%',
    },

    loginCard: {
        flex: 1.75,
        backgroundColor: '#fff',

        marginTop: -18,

        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,

        paddingHorizontal: 22,
        paddingTop: 26,
    },

    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#111827',
        textAlign: 'center',
    },

    subtitle: {
        fontSize: 13,
        color: '#5b6170',
        textAlign: 'center',
        marginTop: 6,
        marginBottom: 22,
    },

    inputContainer: {
        height: 50,

        borderWidth: 1.5,
        borderColor: '#d1d5db',

        borderRadius: 12,

        flexDirection: 'row',
        alignItems: 'center',

        paddingHorizontal: 14,

        marginBottom: 12,

        backgroundColor: '#fff',
    },

    inputContainerFocused: {
        borderColor: '#9ca3af',
        borderWidth: 1.5,
        backgroundColor: '#f3f4f6',
    },

    input: {
        flex: 1,

        fontSize: 15,
        color: '#111827',

        marginLeft: 10,

        ...(Platform.OS === 'web' ? { outlineStyle: 'none' as any } : {}),
    },

    options: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        marginTop: 2,
        marginBottom: 18,
    },

    rememberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    checkbox: {
        width: 22,
        height: 22,

        borderRadius: 5,

        borderWidth: 1,
        borderColor: '#d1d5db',

        alignItems: 'center',
        justifyContent: 'center',

        marginRight: 8,
    },

    checkboxChecked: {
        backgroundColor: '#f97316',
        borderColor: '#f97316',
    },

    rememberText: {
        fontSize: 13,
        color: '#111827',
    },

    forgot: {
        fontSize: 13,
        fontWeight: '600',
        color: '#f97316',
    },

    loginButton: {
        height: 52,

        borderRadius: 13,

        backgroundColor: '#ff5a0a',

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',

        gap: 10,
    },

    loginButtonPressed: {
        opacity: 0.8,
    },

    loginText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700',
    },

    secureContainer: {
        flexDirection: 'row',
        alignItems: 'center',

        marginTop: 20,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#d1d5db',
    },

    secureContent: {
        flexDirection: 'row',
        alignItems: 'center',

        marginHorizontal: 14,
    },

    secureText: {
        fontSize: 12,
        color: '#5b6170',
        marginLeft: 6,
    },
    errorText: {
        color: '#dc2626',
        fontSize: 13,
        marginBottom: 8,
        textAlign: 'center',
    },
});