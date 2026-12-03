
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
  type DrawerContentComponentProps,
} from "@react-navigation/drawer";

import { View, Text, StyleSheet, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function CustomDrawerContent(
  props: DrawerContentComponentProps
) {
  const { dispatch } = useAuth();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => dispatch({ type: "LOGOUT" }),
      },
    ]);
  };

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>P</Text>
        </View>
        <Text style={styles.name}>Prince Kumar</Text>
        <Text style={styles.email}>fooduser@example.com</Text>
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        label="Logout"
        onPress={handleLogout}
        labelStyle={{ color: "#dc2626" }}
      />
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  profile: {
    padding: 20,
    alignItems: "center",
    gap: 8,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  email: {
    color: "#64748b",
  },
});
