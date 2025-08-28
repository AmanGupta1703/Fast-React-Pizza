import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getPosition } from "../../utils/helpers";
import { getAddress } from "../../services/apiGeocoding";

const initialState = {
  status: "idle", // -> "idle", "loading", "error"
  address: "", // -> the data returned from the async function
  error: "", // -> if there is an error in fetching the data
  username: "", // -> the user types on the home screen
  position: {}, // -> user coordinates ( if user accepts the browser popup )
};

export const fetchAddress = createAsyncThunk(
  "user/fetchAddress",
  async function () {
    const userPositionObj = await getPosition();

    const { latitude, longitude } = userPositionObj.coords;

    const addressObj = await getAddress(latitude, longitude);

    const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;
    const position = { latitude, longitude };

    return { address, position };
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUsername(state, action) {
      state.username = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchAddress.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.status = "idle";
        state.address = action.payload.address;
        state.position = action.payload.position;
      })
      .addCase(fetchAddress.rejected, (state) => {
        state.status = "error";
        state.error =
          "There was a problem getting your address. Make sure to fill this field!";
      }),
});

export const { updateUsername } = userSlice.actions;

export default userSlice.reducer;

export const getUser = (store) => store.user;

export const getUsername = (store) => store.user.username;
