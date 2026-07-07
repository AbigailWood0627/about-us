import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

//importing collage components
import Hobbies from './components/Hobbies';
import Food from './components/Food';
import Passions from './components/Passions';



export default function App() {


  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      <View>
        <Hobbies/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff7171',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
//Call collage components (hobbies, food, passions)