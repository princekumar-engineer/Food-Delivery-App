import { View, Text, Button, StyleSheet } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function OnboardingScreen() {
  const { dispatch } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Food Delivery!</Text>
      <Text>Discover restaurants and order your favourite food.</Text>

      <Button
        title="Get Started"
        onPress={() => dispatch({ type: "COMPLETE_ONBOARDING" })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});