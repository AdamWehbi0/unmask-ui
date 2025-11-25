import React, { useState } from 'react';
import { View, StyleSheet, Alert, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useAuthStore } from '../../store/authStore';

type RootStackParamList = {
  VerifyEmail: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'VerifyEmail'>;

export const VerifyEmailScreen: React.FC<Props> = ({ navigation }) => {
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  const verifyEmail = useAuthStore((state) => state.verifyEmail);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleVerify = async () => {
    setError('');

    if (!token.trim()) {
      setError('Verification code is required');
      return;
    }

    try {
      await verifyEmail(token);
      Alert.alert('Success', 'Email verified successfully!');
    } catch (err) {
      Alert.alert('Verification Failed', 'Please check the code and try again');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Verify Your Email</Text>
        <Text style={styles.subtitle}>
          We've sent a verification code to your email. Enter it below.
        </Text>

        <Input
          label="Verification Code"
          placeholder="Enter verification code"
          value={token}
          onChangeText={setToken}
          error={error}
          style={styles.input}
        />

        <Button
          label="Verify"
          onPress={handleVerify}
          loading={isLoading}
          style={styles.verifyButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.dark,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  input: {
    width: '100%',
    marginBottom: SPACING.lg,
  },
  verifyButton: {
    width: '100%',
  },
});
