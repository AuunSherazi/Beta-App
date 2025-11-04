import {
  ADD_PROFILE,
  ADD_TRANSACTION,
  UPDATE_TRANSACTION,
  UPDATE_PROFILE,
  DELETE_PROFILE,
  SET_USERNAME,
} from "./actions";

interface Transaction {
  id: string;
  given: number;
  received: number;
  date: string;
}

interface Profile {
  id: string;
  name: string;
  phone: string;
  picture?: string; 
  transactions: Transaction[];
}

export interface ProfilesState {
  profiles: Profile[];
  nextId: number;
}

const initialProfilesState: ProfilesState = {
  profiles: [],
  nextId: 1,
};

export const profilesReducer = (
  state: ProfilesState = initialProfilesState,
  action: any
): ProfilesState => {
  switch (action.type) {
    case ADD_PROFILE: {
      const newProfile: Profile = {
        id: state.nextId.toString(),
        name: action.payload.name,
        phone: action.payload.phone,
        picture: action.payload.picture,
        transactions: [],
      };
      return {
        ...state,
        profiles: [...state.profiles, newProfile],
        nextId: state.nextId + 1,
      };
    }

    case UPDATE_PROFILE: {
      const { id, name, phone, picture } = action.payload;
      return {
        ...state,
        profiles: state.profiles.map((p) =>
          p.id === id
            ? {
                ...p,
                name: name !== undefined ? name : p.name,
                phone: phone !== undefined ? phone : p.phone,
                picture: picture !== undefined ? picture : p.picture,
              }
            : p
        ),
      };
    }

    case DELETE_PROFILE: {
      return {
        ...state,
        profiles: state.profiles.filter((p) => p.id !== action.payload.id),
      };
    }

    case ADD_TRANSACTION: {
      return {
        ...state,
        profiles: state.profiles.map((p) =>
          p.id === action.payload.profileId
            ? {
                ...p,
                transactions: [
                  ...p.transactions,
                  {
                    id: Date.now().toString(),
                    given: action.payload.given || 0,
                    received: action.payload.received || 0,
                    date: action.payload.date,
                  },
                ],
              }
            : p
        ),
      };
    }

    case UPDATE_TRANSACTION: {
      return {
        ...state,
        profiles: state.profiles.map((p) =>
          p.id === action.payload.profileId
            ? {
                ...p,
                transactions: p.transactions.map((t) =>
                  t.id === action.payload.transactionId
                    ? {
                        ...t,
                        given: action.payload.given,
                        received: action.payload.received,
                        date: action.payload.date,
                      }
                    : t
                ),
              }
            : p
        ),
      };
    }

    default:
      return state;
  }
};


interface UserState {
  userName: string;
  isFirstLaunch: boolean;
}

const initialUserState: UserState = {
  userName: "",
  isFirstLaunch: true,
};

export const userReducer = (
  state: UserState = initialUserState,
  action: any
): UserState => {
  switch (action.type) {
    case SET_USERNAME:
      return { ...state, userName: action.payload, isFirstLaunch: false };
    default:
      return state;
  }
};
