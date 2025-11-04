import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  View,
  ScrollView,
  Image,
  ImageBackground,
  Alert,
  useWindowDimensions,
} from "react-native";
import theme from "../helper/theme";
import { useDispatch, useSelector } from "react-redux";
import { addProfile, deleteProfile, updateProfile } from "../Redux/reduxProfile/actions";
import { RootState } from "../Redux/store";
import * as ImagePicker from "react-native-image-picker";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [profilePic, setProfilePic] = useState<string | null>(null);

  const dispatch = useDispatch();
  const profiles = useSelector((state: RootState) => state.profilesState.profiles);
  const userName = useSelector((state: RootState) => state.userState.userName);

  const { width } = useWindowDimensions();
  const scale = width / 375;

  const handleAddProfile = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Error", "Name and phone number are required.");
      return;
    }
    if (phone.length !== 11 || !/^\d+$/.test(phone)) {
      Alert.alert("Error", "Enter valid phone number");
      return;
    }
    dispatch(addProfile(name, phone, profilePic || undefined));
    setName("");
    setPhone("");
    setProfilePic(null);
  };

  const handleDeleteProfile = (id: string) => {
    Alert.alert("Delete Profile", "Are you sure you want to delete this profile?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => dispatch(deleteProfile(id)) },
    ]);
  };

  const handlePickImage = (id: string) => {
    ImagePicker.launchImageLibrary({ mediaType: "photo", selectionLimit: 1 }, (response) => {
      if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        if (uri) dispatch(updateProfile(id, undefined, undefined, uri));
      }
    });
  };

  const handleSelectProfileImage = () => {
    Alert.alert("Set Profile Picture", "Choose an option", [
      {
        text: "Gallery",
        onPress: () => {
          ImagePicker.launchImageLibrary({ mediaType: "photo", selectionLimit: 1 }, (response) => {
            if (response.assets && response.assets.length > 0) {
              const uri = response.assets[0].uri;
              if (uri) setProfilePic(uri);
            }
          });
        },
      },
      {
        text: "Camera",
        onPress: () => {
          ImagePicker.launchCamera({ mediaType: "photo" }, (response) => {
            if (response.assets && response.assets.length > 0) {
              const uri = response.assets[0].uri;
              if (uri) setProfilePic(uri);
            }
          });
        },
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const renderProfileCard = ({ item }: any) => {
    const totalGiven = item.transactions.reduce((sum: number, t: any) => sum + t.given, 0);
    const totalReceived = item.transactions.reduce((sum: number, t: any) => sum + t.received, 0);

    return (
      <View style={[styles.card, { padding: 14 * scale, borderRadius: 24 * scale }]}>
        <TouchableOpacity onPress={() => handlePickImage(item.id)} activeOpacity={0.7}>
          <Image
            source={item.picture ? { uri: item.picture } : require("../assets/images/user1.png")}
            style={[styles.profileImage, { width: 60 * scale, height: 60 * scale, borderRadius: 30 * scale }]}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cardInfoTouchable}
          activeOpacity={0.85}
          onPress={() => navigation.navigate("Profile", { id: String(item.id) })}
        >
          <View style={styles.cardInfo}>
            <Text style={[styles.cardTitle, { fontSize: 16 * scale }]}>{item.name}</Text>
            <Text style={[styles.cardText, { fontSize: 13 * scale }]}>📞 {item.phone}</Text>
            <Text style={[styles.cardText, { fontSize: 13 * scale }]}>💸 Given: {totalGiven}</Text>
            <Text style={[styles.cardText, { fontSize: 13 * scale }]}>💰 Received: {totalReceived}</Text>
            <Text style={[styles.cardText, { fontSize: 13 * scale }]}>⏳ Pending: {totalGiven - totalReceived}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} onPress={() => handleDeleteProfile(item.id)}>
          <Image
            source={require("../assets/images/delete40.png")}
            style={[styles.iconImageDelete, { width: 24 * scale, height: 24 * scale }]}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ImageBackground source={require("../assets/images/LoanAppss3.png")} style={styles.background} resizeMode="cover">
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.header}>
            {navigation.canGoBack() && (
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Image
                  source={require("../assets/images/alw22.png")}
                  style={[styles.headerImage, { width: 26 * scale, height: 26 * scale }]}
                />
              </TouchableOpacity>
            )}
          </View>

          <Text style={[styles.titleTop, { fontSize: 26 * scale }]}>Welcome</Text>
          {!!userName && <Text style={[styles.baseTop, { fontSize: 22 * scale }]}>{userName}</Text>}

          <View
            style={[
              styles.cardMain,
              {
                padding: 20 * scale,
                borderRadius: 24 * scale,
                borderTopLeftRadius: 40 * scale,
                borderTopRightRadius: 40 * scale,
                marginTop: 40 * scale,
              },
            ]}
          >
            <Text style={[styles.title, { fontSize: 24 * scale }]}>Loan Tracker</Text>

            <TextInput
              placeholder="Enter Name"
              value={name}
              onChangeText={setName}
              style={[styles.inputName, { fontSize: 14 * scale, padding: 10 * scale }]}
              placeholderTextColor={theme.colors.neutral.white}
            />
            <TextInput
              placeholder="Enter Phone (11 digits)"
              value={phone}
              onChangeText={setPhone}
              style={[styles.inputPhone, { fontSize: 14 * scale, padding: 10 * scale }]}
              keyboardType="phone-pad"
              maxLength={11}
              placeholderTextColor={theme.colors.neutral.white}
            />

          <View style={styles.cameraButtonContainer}>
  <TouchableOpacity
    style={[styles.cameraButton, { padding: 12 * scale, borderRadius: 28 * scale, flexDirection: "row" }]}
    onPress={handleSelectProfileImage}
  >
    <Image
      source={require("../assets/images/camera35.png")}
      style={styles.imageCamera}
    />
  </TouchableOpacity>
</View>

            {profilePic && (
              <Image
                source={{ uri: profilePic }}
                style={{
                  width: 80 * scale,
                  height: 80 * scale,
                  borderRadius: 40 * scale,
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              />
            )}

            <TouchableOpacity
              style={[styles.addButton, { padding: 12 * scale, borderRadius: 28 * scale }]}
              onPress={handleAddProfile}
            >
              <Text style={[styles.addButtonText, { fontSize: 16 * scale }]}>Add Profile</Text>
            </TouchableOpacity>

            <FlatList
              data={profiles}
              keyExtractor={(item) => String(item.id)}
              renderItem={renderProfileCard}
              contentContainerStyle={{ paddingBottom: 20 * scale }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    width: "100%", 
    height: "100%" },
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: "transparent" },
  baseTop: {
    alignSelf: "flex-start",
    marginTop: 5,
    marginLeft: 10,
    color: theme.colors.neutral.white,
    fontStyle: "italic",
    fontWeight: "bold",
  },
  titleTop: { 
    alignSelf: "flex-start", 
    marginTop: 20, 
    marginLeft: 10, 
    color: theme.colors.neutral.white },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginTop: 20, 
    marginBottom: 20 },
  backButton: { marginLeft: "5%" },
  headerImage: {},
  cardMain: { flex: 1, 
    borderWidth: 1, 
    borderColor: theme.colors.neutral.white },
  title: { fontWeight: "bold", 
    marginBottom: 20, 
    textAlign: "center", 
    color: theme.colors.neutral.white },
  inputPhone: {
    borderWidth: 3,
    borderColor: theme.colors.neutral.white,
    marginVertical: 6,
    borderRadius: 30,
    backgroundColor: "transparent",
    color: theme.colors.neutral.white,
  },
  inputName: {
    borderWidth: 3,
    borderColor: theme.colors.neutral.white,
    marginVertical: 6,
    borderRadius: 30,
    backgroundColor: "transparent",
    color: theme.colors.neutral.white,
  },
  addButton: { 
    backgroundColor: theme.colors.secondary.light,
    marginVertical: 10, 
    alignItems: "center" },
  addButtonText: { 
    color: theme.colors.neutral.white, 
    fontWeight: "bold",
    
  },
  setProfileText:{ 
    color: theme.colors.neutral.white, 
    fontWeight: "bold",
    marginLeft: 90,
  },
cameraButtonContainer: {
  alignItems: "center", 
  marginVertical: 10,
},

cameraButton: {
  backgroundColor: theme.colors.neutral.white,
  alignItems: "center",
  justifyContent: "center",
  width: "40%",
},

imageCamera: {
  tintColor: theme.colors.neutral.black, 
},

  card: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: theme.colors.background.paper,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
    paddingRight: 10,
  },
  profileImage: { marginRight: 12 },
  cardInfoTouchable: { flex: 1 },
  cardInfo: { flex: 1 },
  cardTitle: { fontWeight: "bold", color: theme.colors.neutral.black },
  cardText: { color: theme.colors.success.main, marginTop: 2 },
  iconButton: { marginLeft: 8 },
  iconImageDelete: { tintColor: theme.colors.error.main },
});
