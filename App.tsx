import React from 'react'
import {Text,StyleSheet} from 'react-native';;
import {SafeAreaView,SafeAreaProvider} from 'react-native-safe-area-context';

const App=()=>{
return(
  
<SafeAreaView style={styles.container}>
<Text>Hellow Ashirafu</Text>
</SafeAreaView>
  
)
}

export default App;
const styles = StyleSheet.create({
container:{
  flex:1,
  backgroundColor:"white",
  alignItems:'center',
  justifyContent:'center',


}

})