import React from "react";
import { View, Text, StyleSheet } from "react-native";

type User = {
  name: {
    first: string;
    last: string;
  };
  email: string;
};

type MicrofrontendScreenProps = {
  user?: User;
};

const MicrofrontendScreen = ({
  route,
}: {
  route: { params: MicrofrontendScreenProps };
}) => {
  const { user } = route?.params || { user: undefined };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Microfrontend: User Details</Text>
        <Text style={styles.message}>No user data provided.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Microfrontend: User Details</Text>
      <Text style={styles.userInfo}>
        Name: {user.name.first} {user.name.last}
      </Text>
      <Text style={styles.userInfo}>Email: {user.email}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  userInfo: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
  },
});

export default MicrofrontendScreen;
