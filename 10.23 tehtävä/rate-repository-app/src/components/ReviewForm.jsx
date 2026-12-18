import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { Formik } from 'formik';
import * as yup from 'yup';
import { Button, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useNavigate } from 'react-router-native';
import Text from './Text';
import { CREATE_REVIEW } from '../graphql/mutations';

const validationSchema = yup.object({
  ownerName: yup
    .string()
    .trim()
    .required('Repository owner is required'),
  repositoryName: yup
    .string()
    .trim()
    .required('Repository name is required'),
  rating: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === '' ? undefined : value,
    )
    .typeError('Rating must be a number')
    .required('Rating is required')
    .min(0, 'Rating must be at least 0')
    .max(100, 'Rating cannot be greater than 100')
    .integer('Rating must be a whole number'),
  text: yup.string(),
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
    padding: 16,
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
  reviewInput: {
    minHeight: 100,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  field: {
    marginBottom: 12,
  },
  error: {
    color: '#d32f2f',
    marginBottom: 4,
  },
  submit: {
    marginTop: 8,
  },
});

const ReviewForm = () => {
  const navigate = useNavigate();
  const [createReview, { loading }] = useMutation(CREATE_REVIEW);
  const [submitError, setSubmitError] = useState('');

  const onSubmit = async (values) => {
    setSubmitError('');

    try {
      const { data } = await createReview({
        variables: {
          review: {
            ...values,
            rating: Number(values.rating),
          },
        },
      });

      const repositoryId = data?.createReview?.repositoryId;
      if (!repositoryId) {
        throw new Error(
          'Review was created, but the repository was not returned.',
        );
      }

      navigate(`/repositories/${repositoryId}`);
    } catch (error) {
      setSubmitError(error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Formik
        initialValues={{
          ownerName: '',
          repositoryName: '',
          rating: '',
          text: '',
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({
          errors,
          handleBlur,
          handleChange,
          handleSubmit,
          touched,
          values,
        }) => (
          <View>
            <View style={styles.field}>
              <Text>Repository owner</Text>
              <TextInput
                accessibilityLabel="Repository owner"
                autoCapitalize="none"
                onBlur={handleBlur('ownerName')}
                onChangeText={handleChange('ownerName')}
                placeholder="e.g. jaredpalmer"
                style={styles.input}
                value={values.ownerName}
              />
              {touched.ownerName && errors.ownerName && (
                <Text style={styles.error}>{errors.ownerName}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text>Repository name</Text>
              <TextInput
                accessibilityLabel="Repository name"
                autoCapitalize="none"
                onBlur={handleBlur('repositoryName')}
                onChangeText={handleChange('repositoryName')}
                placeholder="e.g. formik"
                style={styles.input}
                value={values.repositoryName}
              />
              {touched.repositoryName && errors.repositoryName && (
                <Text style={styles.error}>{errors.repositoryName}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text>Rating</Text>
              <TextInput
                accessibilityLabel="Rating"
                keyboardType="numeric"
                onBlur={handleBlur('rating')}
                onChangeText={handleChange('rating')}
                placeholder="0-100"
                style={styles.input}
                value={values.rating}
              />
              {touched.rating && errors.rating && (
                <Text style={styles.error}>{errors.rating}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text>Review</Text>
              <TextInput
                accessibilityLabel="Review"
                multiline
                onBlur={handleBlur('text')}
                onChangeText={handleChange('text')}
                placeholder="Write your review (optional)"
                style={[styles.input, styles.reviewInput]}
                value={values.text}
              />
              {touched.text && errors.text && (
                <Text style={styles.error}>{errors.text}</Text>
              )}
            </View>

            {submitError ? <Text style={styles.error}>{submitError}</Text> : null}
            <View style={styles.submit}>
              <Button
                disabled={loading}
                onPress={handleSubmit}
                title={loading ? 'Submitting...' : 'Create a review'}
              />
            </View>
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

export default ReviewForm;
