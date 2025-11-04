import { createStore, combineReducers } from "redux";
import { profilesReducer, userReducer } from "./reduxProfile/reducers";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

const rootReducer = combineReducers({
  profilesState: profilesReducer,
  userState: userReducer, 
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["profilesState", "userState"], 
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(persistedReducer);
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
