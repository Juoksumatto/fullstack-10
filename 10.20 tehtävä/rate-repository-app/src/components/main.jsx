import RepositoryList from './RepositoryList';
import { Route, Routes } from 'react-router-native';
import { StyleSheet, View } from 'react-native';
import SignIn from './signIn';
import AppBar from './AppBar';
import SingleRepository from './SingleRepository';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
      <AppBar />
      <View style={styles.content}>
        <Routes>
          <Route path="/" element={<RepositoryList />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/repositories/:id" element={<SingleRepository />} />
        </Routes>
      </View>
    </View>
  );
};
export default Main;