import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import DrawerNav from "./navegacao/DrawerNav";
// import StackNav from "./navegacao/StackNav";

export default props => {
    return (
        <SafeAreaView style={styles.constainer}>
            <NavigationContainer>
                {/* <StackNav /> */}
                <DrawerNav />
            </NavigationContainer>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    constainer: {
        flex: 1,
    }
})