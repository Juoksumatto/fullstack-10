import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from './graphql/queries';

const useRepositories = (variables) => {
  const { data, loading, refetch, error } = useQuery(GET_REPOSITORIES, {
    variables,
    fetchPolicy: 'cache-and-network',
  });

  return { repositories: data?.repositories, loading, refetch, error };
};

export default useRepositories;