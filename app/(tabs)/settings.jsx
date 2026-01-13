import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";

const settings = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{fontSize:55, textAlign:'center'}}>settings</Text>
        <Text style={{fontSize:18, textAlign:'center', padding:16}}>
          This is a placeholder for the Settings screen. You can add settings
        </Text>

        <Link href="/" style={{fontSize:18, color:'blue', textAlign:'center', padding:16}}>Go Back Home button</Link>
      </View>
    </SafeAreaView>
  );
};

export default settings;

const styles = StyleSheet.create({});
