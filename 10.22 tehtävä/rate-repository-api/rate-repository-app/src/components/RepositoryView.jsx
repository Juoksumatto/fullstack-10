import { useQuery } from '@apollo/client/react';
import { useParams } from 'react-router-native';
import { GET_REPOSITORY } from '../graphql/queries';
import RepositoryItem from './RepositoryItem';
import Text from './Text';

const RepositoryView = () => {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_REPOSITORY, {
    variables: { id },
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

  return <RepositoryItem item={repository} showGitHubButton />;
};

export default RepositoryView;