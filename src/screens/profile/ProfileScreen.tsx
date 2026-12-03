import { View, Text, Button, StyleSheet } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";


import type { ProfileDrawerParamList } from "../../types/navigation.types";

type Props = DrawerScreenProps<
  ProfileDrawerParamList,
  "ProfileHome"
>;

export default function ProfileScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <Button
        title="Open Menu"
        onPress={() => navigation.openDrawer()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});