import React from "react";
import { View, StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";

export default props => {
    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props}>
                <View style={styles.container}>
                    <View>
                        <Text>Tony Stark</Text>
                        <Text>tony-stark@iron-man.com</Text>
                    </View>
                    <Image source={require('../assets/iron-man.jpg')} style={styles.imgLogo} />
                </View>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>
            <TouchableOpacity style={styles.rodapeBotao}>
                <Text style={styles.rodapeText}>Logout</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#f6f6f6"

    },
    titulo: {
        fontSize: 30,
    },
    imgLogo: {
        width: 60,
        height: 60,
        borderRadius: 30
    },
    rodapeText: {
        position: "absolute",
        bottom: 10,
        alignItems: "center",
    },
    rodapeBotao: {
        position: "absolute",
        right: 0,
        left: 0,
        bottom: 50,
        backgroundColor: "#a8a4a4ff",
        padding: 20,
        borderRadius: 6,
        justifyContent:"center",
        alignItems:"center",
        margin:10,
    }
})