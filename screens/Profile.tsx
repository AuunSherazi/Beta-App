import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  View,
  ImageBackground,
  ScrollView,
  TextInput,
  LayoutAnimation,
  UIManager,
  Platform,
  useWindowDimensions,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import theme from "../helper/theme";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../Redux/store";
import { addTransaction, updateTransaction } from "../Redux/reduxProfile/actions";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

export default function ProfileScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const profile = useSelector((state: RootState) =>
    state.profilesState.profiles.find((p) => String(p.id) === String(id))
  );
  const userName = useSelector((state: RootState) => state.userState.userName);
  const dispatch = useDispatch();

  const { width } = useWindowDimensions();
  const scale = width / 375;

  const [activeAccordion, setActiveAccordion] = useState<"given" | "received" | null>(null);
  const [given, setGiven] = useState("");
  const [received, setReceived] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingType, setEditingType] = useState<"given" | "received" | null>(null);

  if (!profile) return <Text>Profile not found</Text>;

  const totalGiven = profile.transactions.reduce((sum, t) => sum + t.given, 0);
  const totalReceived = profile.transactions.reduce((sum, t) => sum + t.received, 0);

  const toggleAccordion = (type: "given" | "received") => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveAccordion(activeAccordion === type ? null : type);
  };

  const resetForm = () => {
    setGiven("");
    setReceived("");
    setSelectedDate(new Date());
    setEditingId(null);
    setEditingType(null);
  };

  const handleAddTransaction = (type: "given" | "received") => {
    const givenNum = type === "given" ? Number(given) || 0 : 0;
    const receivedNum = type === "received" ? Number(received) || 0 : 0;
    if (givenNum === 0 && receivedNum === 0) return;

    dispatch(addTransaction(profile.id, givenNum, receivedNum, selectedDate.toISOString()));
    resetForm();
  };

  const handleEditTransaction = (t: any, type: "given" | "received") => {
    setEditingId(t.id);
    setEditingType(type);
    setGiven(t.given ? t.given.toString() : "");
    setReceived(t.received ? t.received.toString() : "");
    setSelectedDate(new Date(t.date));
    setActiveAccordion(type);
  };

  const handleSaveEdit = () => {
    if (!editingId || !editingType) return;
    dispatch(
      updateTransaction(
        profile.id,
        editingId,
        Number(given) || 0,
        Number(received) || 0,
        selectedDate.toISOString()
      )
    );
    resetForm();
  };

  return (
    <ImageBackground source={require("../assets/images/LoanAppss3.png")} style={styles.background}>
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={{ marginVertical: 16 * scale }} onPress={() => navigation.goBack()}>
          <Image
            source={require("../assets/images/alb20.png")}
            style={{ width: 28 * scale, height: 28 * scale, tintColor: theme.colors.neutral.white }}
          />
        </TouchableOpacity>

        <Text style={[styles.titleTop, { fontSize: 26 * scale }]}>Welcome, {userName}</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[
              styles.cardMain,
              { padding: 16 * scale, marginTop: 20 * scale, borderRadius: 30 * scale },
            ]}
          >
            <View style={[styles.headerBox, { marginVertical: 12 * scale }]}>
              <Text style={[styles.title, { fontSize: 22 * scale }]}>{profile.name}</Text>
              <Text style={[styles.pendingText, { fontSize: 14 * scale }]}>
                Pending: {totalGiven - totalReceived}
              </Text>
            </View>

            <View style={styles.rowButtons}>
              <TouchableOpacity
                style={[styles.mainButton, { padding: 12 * scale, borderRadius: 32 * scale }]}
                onPress={() => toggleAccordion("given")}
              >
                <Text style={[styles.mainButtonText, { fontSize: 14 * scale }]}>
                  Given {activeAccordion === "given" ? "▲" : "▼"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.mainButton, { padding: 12 * scale, borderRadius: 32 * scale }]}
                onPress={() => toggleAccordion("received")}
              >
                <Text style={[styles.mainButtonText, { fontSize: 14 * scale }]}>
                  Received {activeAccordion === "received" ? "▲" : "▼"}
                </Text>
              </TouchableOpacity>
            </View>

            {activeAccordion === "given" && (
              <View style={[styles.historyBox, { padding: 10 * scale }]}>
                {profile.transactions
                  .filter((t) => t.given > 0)
                  .map((t) => (
                    <View key={t.id} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                      <Text style={[styles.historyText, { fontSize: 13 * scale }]}>
                        Given: {t.given} | Date: {new Date(t.date).toLocaleDateString()}
                      </Text>
                      <TouchableOpacity onPress={() => handleEditTransaction(t, "given")}>
                        <Text style={{ color: "blue", fontSize: 12 * scale }}>Edit</Text>
                      </TouchableOpacity>
                    </View>
                  ))}

                <View style={[styles.card, { padding: 12 * scale, borderRadius: 20 * scale }]}>
                  <TextInput
                    placeholder="Enter Given Amount"
                    value={given}
                    onChangeText={setGiven}
                    keyboardType="numeric"
                    style={[styles.input, { fontSize: 13 * scale, padding: 10 * scale }]}
                    placeholderTextColor="#000"
                  />

                  <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    style={[styles.addButton, { padding: 10 * scale, borderRadius: 10 * scale }]}
                  >
                    <Text style={[styles.addButtonText, { fontSize: 13 * scale }]}>
                      Pick Date: {selectedDate.toLocaleDateString()}
                    </Text>
                  </TouchableOpacity>

                  {showDatePicker && (
                    <DateTimePicker
                      value={selectedDate}
                      mode="date"
                      onChange={(event, date) => {
                        setShowDatePicker(false);
                        if (date) setSelectedDate(date);
                      }}
                    />
                  )}

                  <TouchableOpacity
                    style={[styles.addButton, { padding: 10 * scale, borderRadius: 10 * scale }]}
                    onPress={editingId ? handleSaveEdit : () => handleAddTransaction("given")}
                  >
                    <Text style={[styles.addButtonText, { fontSize: 13 * scale }]}>
                      {editingId ? "Save Changes" : "Add"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {activeAccordion === "received" && (
              <View style={[styles.historyBox, { padding: 10 * scale }]}>
                {profile.transactions
                  .filter((t) => t.received > 0)
                  .map((t) => (
                    <View key={t.id} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                      <Text style={[styles.historyText, { fontSize: 13 * scale }]}>
                        Received: {t.received} | Date: {new Date(t.date).toLocaleDateString()}
                      </Text>
                      <TouchableOpacity onPress={() => handleEditTransaction(t, "received")}>
                        <Text style={{ color: "blue", fontSize: 12 * scale }}>Edit</Text>
                      </TouchableOpacity>
                    </View>
                  ))}

                <View style={[styles.card, { padding: 12 * scale, borderRadius: 20 * scale }]}>
                  <TextInput
                    placeholder="Enter Received Amount"
                    value={received}
                    onChangeText={setReceived}
                    keyboardType="numeric"
                    style={[styles.input, { fontSize: 13 * scale, padding: 10 * scale }]}
                    placeholderTextColor="#000"
                  />

                  <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    style={[styles.addButton, { padding: 10 * scale, borderRadius: 10 * scale }]}
                  >
                    <Text style={[styles.addButtonText, { fontSize: 13 * scale }]}>
                      Pick Date: {selectedDate.toLocaleDateString()}
                    </Text>
                  </TouchableOpacity>

                  {showDatePicker && (
                    <DateTimePicker
                      value={selectedDate}
                      mode="date"
                      onChange={(event, date) => {
                        setShowDatePicker(false);
                        if (date) setSelectedDate(date);
                      }}
                    />
                  )}

                  <TouchableOpacity
                    style={[styles.addButton, { padding: 10 * scale, borderRadius: 10 * scale }]}
                    onPress={editingId ? handleSaveEdit : () => handleAddTransaction("received")}
                  >
                    <Text style={[styles.addButtonText, { fontSize: 13 * scale }]}>
                      {editingId ? "Save Changes" : "Add"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    padding: 16 },
  background: { 
    flex: 1, 
    resizeMode: "cover"
   },
  titleTop: { 
    marginLeft: 10,
     color: theme.colors.neutral.white 
    },
  baseTop: { 
    marginLeft: 10,
     color: theme.colors.neutral.white, fontStyle: "italic",
      fontWeight: "bold"
     },
  cardMain: { 
    backgroundColor: theme.colors.neutral.white 
  },
  headerBox: { 
    alignItems: "center"
   },
  title: { fontWeight: "bold",
     color: theme.colors.neutral.black, fontStyle: "italic" 
    },
  pendingText: { 
    fontWeight: "bold",
     color: theme.colors.error.main 
    },
  rowButtons: { 
    flexDirection: "row", 
    justifyContent: "space-around",
     width: "100%", 
     marginVertical: 10
     },
  mainButton: { 
    flex: 0.45,
     backgroundColor: theme.colors.primary.main,
      alignItems: "center" 
    },
  mainButtonText: {
     color: theme.colors.neutral.black,
      fontWeight: "bold" 
    },
  historyBox: { 
    marginVertical: 10, 
    borderRadius: 10, 
    backgroundColor: theme.colors.success.light, 
    width: "90%", 
    alignSelf: "center"
   },
  historyText: {
     color: theme.colors.neutral.black 
    },
  card: { 
    marginTop: 10,
     backgroundColor: theme.colors.neutral.white
     },
  input: { 
    borderWidth: 1, 
    borderColor: theme.colors.neutral.black, 
    borderRadius: 10, 
    marginBottom: 10, 
    color: theme.colors.neutral.black
   },
  addButton: { 
     backgroundColor: theme.colors.primary.main,
     alignItems: "center", 
     marginTop: 8 
    },
  addButtonText: {
     color: theme.colors.neutral.black,
      fontWeight: "bold" 
    },
});
