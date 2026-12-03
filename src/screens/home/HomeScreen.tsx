import { View, Text, Pressable, StyleSheet } from "react-native";
import type { HomeStackParamList } from "../../types/navigation.types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Props = NativeStackScreenProps<
  HomeStackParamList,
  "HomeFeed"
>;

export default function HomeScreen({ navigation }: Props) {
  const openRestaurant = () => {
navigation.navigate("RestaurantDetail", {
  restaurantId: "123",
  restaurantName: "Burger House",
  price: 249,
});
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover Restaurants</Text>

      <Pressable style={styles.card} onPress={openRestaurant}>
        <Text style={styles.restaurantName}>Burger House</Text>
        <Text>Starting at ₹249</Text>
        <Text style={styles.link}>View Restaurant →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  link: {
    marginTop: 12,
    color: "#2563eb",
  },
});