import { View, Text, StyleSheet, Button } from "react-native";

import type { HomeStackParamList } from "../../types/navigation.types";
import { useCart } from "../../context/CartContext";
import { NativeStackScreenProps } from "@react-navigation/native-stack";


type Props = NativeStackScreenProps<
  HomeStackParamList,
  "RestaurantDetail"
>;

export default function RestaurantDetailScreen({ route, navigation }: Props) {
  const { restaurantId, restaurantName, price } = route.params ?? {};

  const restaurant = {
    id: restaurantId,
    name: restaurantName ?? "Burger House",
    price: price ?? 249,
  };

  const { dispatch } = useCart();

  const addToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: `${restaurant.id}-classic-burger`,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        name: "Classic Burger",
        price: restaurant.price,
        quantity: 1,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{restaurant.name}</Text>
      <Text>Classic Burger — ₹{restaurant.price}</Text>

      <Button title="Add to Cart" onPress={addToCart} />

      <Button title="Go to Cart" onPress={() => navigation.navigate("Cart")} />

      <Button title="Go Back" onPress={() => navigation.goBack()} />

      <Button
        title="Replace with Cart"
        onPress={() => navigation.replace("Cart")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
  },
});
