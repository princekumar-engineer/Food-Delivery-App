import { View, Text, Button, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { useCart } from "../../context/CartContext";
import type { HomeStackParamList } from "../../types/navigation.types";


type Props = NativeStackScreenProps<HomeStackParamList, "Cart">;

export default function CartScreen({ navigation }: Props) {

  const { state, dispatch, cartTotal, cartCount } = useCart();

  if (state.items.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Your cart is empty</Text>
        <Text>Add some delicious food!</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Cart ({cartCount})</Text>

      {state.items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.restaurant}>{item.restaurantName}</Text>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text>₹{item.price} × {item.quantity}</Text>

          <View style={styles.actions}>
            <Button
              title="-"
              onPress={() =>
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: {
                    id: item.id,
                    quantity: item.quantity - 1,
                  },
                })
              }
            />

            <Text>{item.quantity}</Text>

            <Button
              title="+"
              onPress={() =>
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: {
                    id: item.id,
                    quantity: item.quantity + 1,
                  },
                })
              }
            />

            <Button
              title="Remove"
              color="red"
              onPress={() =>
                dispatch({
                  type: "REMOVE_ITEM",
                  payload: { id: item.id },
                })
              }
            />
          </View>
        </View>
      ))}

      <Text style={styles.total}>Total: ₹{cartTotal}</Text>

      <Button
        title="Clear Cart"
        color="red"
        onPress={() => dispatch({ type: "CLEAR_CART" })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    gap: 8,
  },
  restaurant: {
    fontSize: 13,
    color: "#64748b",
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
