export const ADD_PROFILE = "ADD_PROFILE";
export const ADD_TRANSACTION = "ADD_TRANSACTION";
export const UPDATE_TRANSACTION = "UPDATE_TRANSACTION";
export const UPDATE_PROFILE = "UPDATE_PROFILE";
export const DELETE_PROFILE = "DELETE_PROFILE";
export const SET_USERNAME = "SET_USERNAME";

export const addProfile = (name: string, phone: string, picture?: string) => ({
  type: ADD_PROFILE,
  payload: { name, phone, picture },
});

export const addTransaction = (
  profileId: string,
  given: number,
  received: number,
  date: string
) => ({
  type: ADD_TRANSACTION,
  payload: { profileId, given, received, date },
});

export const updateTransaction = (
  profileId: string,
  transactionId: string,
  given: number,
  received: number,
  date: string
) => ({
  type: UPDATE_TRANSACTION,
  payload: { profileId, transactionId, given, received, date },
});

export const updateProfile = (
  id: string,
  name?: string,
  phone?: string,
  picture?: string
) => ({
  type: UPDATE_PROFILE,
  payload: { id, name, phone, picture },
});

export const deleteProfile = (id: string) => ({
  type: DELETE_PROFILE,
  payload: { id },
});

export const setUsername = (userName: string) => ({
  type: SET_USERNAME,
  payload: userName,
});
