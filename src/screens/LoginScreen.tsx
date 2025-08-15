import React, { useState } from "react";
import { View } from "react-native";
import { Button, TextInput, SegmentedButtons, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
  const [mode, setMode] = useState("password");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const nav = useNavigation<any>();

  const login = async () => {
    // Mock login: any input logs in
    nav.navigate("Jobs");
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
      <SegmentedButtons
        value={mode}
        onValueChange={(v) => setMode(v)}
        buttons={[
          { value: "password", label: "Username/Password" },
          { value: "phone", label: "Mobile OTP" },
        ]}
      />
      {mode === "password" ? (
        <>
          <TextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            style={{ marginTop: 16 }}
          />
          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{ marginTop: 8 }}
          />
          <Button mode="contained" onPress={login} style={{ marginTop: 16 }}>
            Login
          </Button>
        </>
      ) : (
        <>
          <TextInput
            label="Mobile (+91...)"
            value={mobile}
            onChangeText={setMobile}
            style={{ marginTop: 16 }}
          />
          <Button
            mode="contained"
            onPress={() => {
              /* mock send */
            }}
            style={{ marginTop: 16 }}
          >
            Send OTP
          </Button>
          <TextInput
            label="OTP"
            value={otp}
            onChangeText={setOtp}
            style={{ marginTop: 16 }}
          />
          <Button mode="contained" onPress={login} style={{ marginTop: 16 }}>
            Verify & Login
          </Button>
        </>
      )}
      <Text style={{ marginTop: 12, color: "#666" }}>
        Mock login: any credentials will work.
      </Text>
    </View>
  );
}
