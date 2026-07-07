import { StyleSheet, View, Text, ImageSourcePropType } from 'react-native';
import {StaticCollage} from "react-native-images-collage";
import { Image } from 'expo-image';

const partnerImages= require('../assets/Rigos.jpeg');


//props? : maybe
export default function Hobbies() {


    return (
    <View style={styles.buttonContainer}>
       <Image source={partnerImages}/>;
       {/* <Image source={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTR9peAe-8q2DvAFHvJ_ngkU2RS6lJ5Fw2G33Vhr9440-Kn9qZ_mNgYcM_NigJYjIStI_EBClA6r08Nw1I7Wlz4NQPw39u_xus3Ibu-dvH&s=10"}/>; */}
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },
});