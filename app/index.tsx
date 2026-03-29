import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StartScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Text style={styles.topText}>S E C U R E    L E D G E R</Text>

      <Image
        style={{
          height: 200,
          width: 200,
          borderRadius: 10,
          alignSelf: "center",
          marginTop: 60,
          shadowColor: "#fff",
          shadowOpacity: 1,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
        }}
        source={require("../assets/images/web3applogo.png")}
      />

      <Text style={styles.mainText}>Obsidian</Text>
      <Text style={styles.subText}>The elite standard </Text>
      <Text style={styles.subText}>
        for decentralized finance and asset custody.{" "}
      </Text>

      <TouchableOpacity
        style={styles.Button}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text
          style={{
            padding: 5,
            textAlign: "center",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Create New Wallet!
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.Button}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text
          style={{
            padding: 5,
            textAlign: "center",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Import Wallet
        </Text>
      </TouchableOpacity>
      <Text style={[styles.footer,{marginTop:90}]}>
        By using Obsidian,you agree to
      </Text>
      <Text style={styles.footer}>
    
         our Terms of Service and Privacy Policy.{" "}
      </Text>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: "#2b2828" },
  topText: { fontSize: 16, color: "white", alignSelf: "center", marginTop: 60 },
  subText: {
    fontSize: 16,
    color: "white",
    alignSelf: "center",
    paddingHorizontal: 25,
    fontWeight: "600",
    color: "#5c5c5c",
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 6 },
  },
  mainText: {
    fontSize: 52,
    color: "white",
    alignSelf: "center",
    marginTop: 40,
    fontWeight: "600",
  },
  Button: {
    height: 50,
    width: 250,
    backgroundColor: "#8d8d8d",
    alignSelf: "center",
    marginTop: 15,
    justifyContent: "center",
    borderRadius: 10,
  },
  footer: {
    fontSize: 16,
    color: "white",
    alignSelf: "center",
    paddingHorizontal: 25,
    fontWeight: "600",
    color: "#5c5c5c",
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 6 },
    
  },
});
