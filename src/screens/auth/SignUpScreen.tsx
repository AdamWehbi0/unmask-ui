import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { COLORS, SPACING, TYPOGRAPHY, GENDER_OPTIONS, INTEREST_OPTIONS } from '../../utils/constants';
import {
  validateEmail,
  validatePassword,
  validateName,
  validateAge,
} from '../../utils/validation';
import { useAuthStore } from '../../store/authStore';
import { SignUpData } from '../../types';

type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  VerifyEmail: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'M' | 'F' | 'NB' | ''>('');
  const [location, setLocation] = useState('');
  const [interests, setInterests] = useState<string[]>([]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleSignUp = async () => {
    const newErrors: Record<string, string> = {};

    if (!validateEmail(email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!validateName(name)) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const ageNum = parseInt(age, 10);
    if (!validateAge(ageNum)) {
      newErrors.age = 'Age must be between 18 and 120';
    }

    if (!gender) {
      newErrors.gender = 'Please select a gender';
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!location) {
      newErrors.location = 'Location is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const signupData: SignUpData = {
        email,
        password,
        name,
        age: ageNum,
        gender: gender as 'M' | 'F' | 'NB',
        location,
        interests,
      };

      await register(signupData);
    } catch (error) {
      Alert.alert('Sign Up Failed', 'Please try again');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={styles.title}>Create Account</Text>

        <Input
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          error={errors.email}
          style={styles.input}
        />

        <Input
          label="Name"
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          error={errors.name}
          style={styles.input}
        />

        <Input
          label="Age"
          placeholder="Enter your age"
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          error={errors.age}
          maxLength={3}
          style={styles.input}
        />

        <View style={styles.genderContainer}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderOptions}>
            {GENDER_OPTIONS.map((option) => (
              <Button
                key={option.value}
                label={option.label}
                onPress={() => setGender(option.value as 'M' | 'F' | 'NB')}
                variant={gender === option.value ? 'primary' : 'outline'}
                size="small"
                style={styles.genderButton}
              />
            ))}
          </View>
          {errors.gender && <Text style={styles.error}>{errors.gender}</Text>}
        </View>

        <Input
          label="Location"
          placeholder="Enter your city"
          value={location}
          onChangeText={setLocation}
          error={errors.location}
          style={styles.input}
        />

        <View style={styles.interestsContainer}>
          <Text style={styles.label}>Interests</Text>
          <View style={styles.interestsGrid}>
            {INTEREST_OPTIONS.map((interest) => (
              <Button
                key={interest}
                label={interest}
                onPress={() => {
                  if (interests.includes(interest)) {
                    setInterests(interests.filter((i) => i !== interest));
                  } else {
                    setInterests([...interests, interest]);
                  }
                }}
                variant={interests.includes(interest) ? 'primary' : 'outline'}
                size="small"
                style={styles.interestButton}
              />
            ))}
          </View>
        </View>

        <Input
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
          style={styles.input}
        />

        <Input
          label="Confirm Password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          error={errors.confirmPassword}
          style={styles.input}
        />

        <Button
          label="Create Account"
          onPress={handleSignUp}
          loading={isLoading}
          style={styles.signupButton}
        />

        <View style={styles.loginContainer}>
          <Button
            label="Already have an account? Login"
            onPress={() => navigation.navigate('Login')}
            variant="outline"
            style={styles.loginButton}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.dark,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  input: {
    marginBottom: SPACING.lg,
  },
  genderContainer: {
    marginBottom: SPACING.lg,
  },
  label: {
    ...TYPOGRAPHY.small,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: SPACING.sm,
  },
  genderOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  genderButton: {
    flex: 1,
    marginHorizontal: SPACING.xs,
  },
  interestsContainer: {
    marginBottom: SPACING.lg,
  },
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  interestButton: {
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  error: {
    ...TYPOGRAPHY.tiny,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },
  signupButton: {
    marginTop: SPACING.lg,
  },
  loginContainer: {
    marginTop: SPACING.xl,
  },
  loginButton: {
    marginTop: SPACING.md,
  },
});
