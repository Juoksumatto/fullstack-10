import { FlatList, View, StyleSheet } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { useParams } from 'react-router-native';
import { GET_REPOSITORY } from '../graphql/queries';
import RepositoryItem from './RepositoryItem';
import Text from './Text';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 16,
    paddingBottom: 8,
  },
  review: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    padding: 16,
  },
  rating: {
    alignItems: 'center',
    backgroundColor: '#0366d6',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    marginRight: 16,
    width: 48,
  },
  ratingText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  reviewContent: {
    flex: 1,
  },
  username: {
    fontWeight: 'bold',
  },
  date: {
    color: '#586069',
    marginBottom: 8,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

const ReviewItem = ({ review }) => (
  <View style={styles.review}>
    <View style={styles.rating}>
      <Text style={styles.ratingText}>{review.rating}</Text>
    </View>
    <View style={styles.reviewContent}>
      <Text style={styles.username}>{review.user.username}</Text>
      <Text style={styles.date}>{formatDate(review.createdAt)}</Text>
      <Text>{review.text}</Text>
    </View>
  </View>
);

const SingleRepository = () => {
  const { id } = useParams();
  const { data, loading, error } = useQuery(GET_REPOSITORY, {
    variables: { id },
    fetchPolicy: 'cache-and-network',
  });

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error loading repository: {error.message}</Text>;
  }

  const repository = data?.repository;

  if (!repository) {
    return <Text>Repository not found.</Text>;
  }

  const reviews = repository.reviews.edges.map(({ node }) => node);

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => <ReviewItem review={item} />}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        <View>
          <RepositoryItem item={repository} showGitHubButton />
          <Text style={styles.sectionTitle}>Reviews</Text>
        </View>
      }
    />
  );
};

export default SingleRepository;