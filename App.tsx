import React from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  return (
    <SafeAreaView style={styles.contain}>
      <Text style={styles.container}>Profile details</Text>
      <Text style={{ fontSize: 20, fontStyle: "italic", marginLeft: 20 }}>
        First Name
      </Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         />
      <Text>Second Name</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         />
         <Text>Last Name</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         />
         <Text>Mobile Phone</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         />
         <Text>Email</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         /><Text>Country</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         /><Text>Regiion</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         />
         <Text>District</Text>
      <TextInput style={styles.input} placeholder="Write Your name"
         />
    </SafeAreaView>
  );
};
export default App;

const styles = StyleSheet.create({
  container: {
    fontSize: 40,
    color: "green",
  },
  contain: {
    flex: 1,
    alignItems: "center",
    borderWidth: 2,
  },
  input: {
    height: 20,
    width: 300,
    borderWidth: 2,
    borderRadius:20
  },
});
