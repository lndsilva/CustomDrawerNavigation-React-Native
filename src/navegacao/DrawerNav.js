import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";

import Splash from "../components/Splash";
import Login from "../components/Login";
import Home from "../components/Home";
import CustomDrawerNav from "../components/CustomDrawerNav";

const Drawer = createDrawerNavigator()

export default props => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: true,
                headerStyle: {
                    backgroundColor: "transparent",
                    elevation: 0,
                    shadowOpacity: 0
                },
                headerTitle:"",
            }}
            drawerContent={(props) => <CustomDrawerNav {...props} />}>
            <Drawer.Screen name="Splash" component={Splash} />
            <Drawer.Screen name="Login" component={Login} />
            <Drawer.Screen name="Home" component={Home} />
        </Drawer.Navigator>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    titulo: {
        fontSize: 30,
    }
})