import RepositoryList from './RepositoryList';
import { Route, Routes } from 'react-router-native';
import { StyleSheet, View } from 'react-native';
import SignIn from './signIn';
import SignUp from './Singup';
import AppBar from './AppBar';
import SingleRepository from './SingleRepository';
import ReviewForm from './ReviewForm';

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
          <Route path="/signup" element={<SignUp />} />
          <Route path="/repositories/:id" element={<SingleRepository />} />
          <Route path="/create-review" element={<ReviewForm />} />
        </Routes>
      </View>
    </View>
  );
};
export default Main;