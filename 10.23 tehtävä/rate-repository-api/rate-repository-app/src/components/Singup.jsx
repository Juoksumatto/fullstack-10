import { useState } from 'react';
import { Button, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import Text from './Text';
import useSignUp from '../hooks/useSingUp';

const validationSchema = yup.object({
  username: yup
    .string()
    .required('Username is required')
    .min(5, 'Username must be at least 5 characters')
    .max(30, 'Username must be at most 30 characters'),
  password: yup
    .string()
    .required('Password is required')
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password must be at most 50 characters'),
  passwordConfirmation: yup
    .string()
    .required('Password confirmation is required')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
    padding: 16,
  },
  field: {
    marginBottom: 12,
  },
  input: {
    borderColor: '#6e6e6e',
    borderRadius: 5,
    borderWidth: 1,
    marginBottom: 4,
    marginTop: 6,
    minHeight: 44,
    paddingHorizontal: 10,
  },
  error: {
    color: '#d32f2f',
    marginBottom: 4,
  },
  submit: {
    marginTop: 8,
  },
});

export const SignUpContainer = ({
  loading = false,
  onSubmit,
  submitError = '',
}) => (
  <ScrollView contentContainerStyle={styles.container}>
    <Formik
      initialValues={{
        username: '',
        password: '',
        passwordConfirmation: '',
      }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        errors,
        handleBlur,
        handleChange,
        handleSubmit,
        isSubmitting,
        touched,
        values,
      }) => (
        <View>
          <View style={styles.field}>
            <Text>Username</Text>
            <TextInput
              accessibilityLabel="Username"
              autoCapitalize="none"
              onBlur={handleBlur('username')}
              onChangeText={handleChange('username')}
              placeholder="Username"
              style={styles.input}
              value={values.username}
            />
            {touched.username && errors.username ? (
              <Text style={styles.error}>{errors.username}</Text>
            ) : null}
          </View>

          <View style={styles.field}>
            <Text>Password</Text>
            <TextInput
              accessibilityLabel="Password"
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
              placeholder="Password"
              secureTextEntry
              style={styles.input}
              value={values.password}
            />
            {touched.password && errors.password ? (
              <Text style={styles.error}>{errors.password}</Text>
            ) : null}
          </View>

          <View style={styles.field}>
            <Text>Password confirmation</Text>
            <TextInput
              accessibilityLabel="Password confirmation"
              onBlur={handleBlur('passwordConfirmation')}
              onChangeText={handleChange('passwordConfirmation')}
              placeholder="Password confirmation"
              secureTextEntry
              style={styles.input}
              value={values.passwordConfirmation}
            />
            {touched.passwordConfirmation && errors.passwordConfirmation ? (
              <Text style={styles.error}>{errors.passwordConfirmation}</Text>
            ) : null}
          </View>

          {submitError ? <Text style={styles.error}>{submitError}</Text> : null}
          <View style={styles.submit}>
            <Button
              disabled={loading || isSubmitting}
              onPress={handleSubmit}
              title={loading || isSubmitting ? 'Signing up...' : 'Sign Up'}
            />
          </View>
        </View>
      )}
    </Formik>
  </ScrollView>
);

const SignUp = () => {
  const [signUp, { loading }] = useSignUp();
  const [submitError, setSubmitError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async ({ username, password }) => {
    setSubmitError('');

    try {
      await signUp({ username, password });
      navigate('/');
    } catch (error) {
      setSubmitError(error.message);
    }
  };

  return (
    <SignUpContainer
      loading={loading}
      onSubmit={onSubmit}
      submitError={submitError}
    />
  );
};

export default SignUp;