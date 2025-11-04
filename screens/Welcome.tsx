import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
} from "react-native";
import theme from "../helper/theme";
import { useDispatch } from "react-redux";
import { setUsername } from "../Redux/reduxProfile/actions";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

export default function WelcomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const scale = width / 375;
  const [userName, setUserNameLocal] = useState("");
  const dispatch = useDispatch();

  const handleStart = () => {
    const trimmed = userName.trim();
    if (!trimmed) return;
    dispatch(setUsername(trimmed));
    // Reset so Welcome disappears and Home becomes the root
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  return (
    <ImageBackground
      source={require("../assets/images/LoanAppss3.png")}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.mainCard,
            { paddingVertical: 30 * scale, paddingHorizontal: 18 * scale },
          ]}
        >
          <Text style={[styles.title, { fontSize: 24 * scale }]}>
            Welcome to Loan Tracker
          </Text>

          <TextInput
            placeholder="Enter your name"
            value={userName}
            onChangeText={setUserNameLocal}
            style={[
              styles.input,
              { fontSize: 16 * scale, padding: 10 * scale, borderRadius: 20 * scale },
            ]}
            placeholderTextColor={theme.colors.neutral.white}
          />

          <TouchableOpacity
            style={[
              styles.button,
              {
                paddingVertical: 12 * scale,
                paddingHorizontal: 28 * scale,
                borderRadius: 20 * scale,
              },
            ]}
            onPress={handleStart}
          >
            <Text style={[styles.buttonText, { fontSize: 16 * scale }]}>
              Get Started
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: "cover" },
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  mainCard: {
    width: "85%",
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5,
    backgroundColor: "transparent",
  },
  title: {
    fontWeight: "bold",
    color: theme.colors.neutral.white,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 2,
    borderColor: theme.colors.neutral.white,
    color: theme.colors.neutral.white,
    width: "90%",
    marginBottom: 20,
    backgroundColor: "transparent",
  },
  button: { backgroundColor: theme.colors.secondary.light, marginTop: 10 },
  buttonText: { color: theme.colors.neutral.white, fontWeight: "bold" },
});
