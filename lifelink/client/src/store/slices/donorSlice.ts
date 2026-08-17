import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type Donor = {
  id: string;
  name: string;
  bloodGroup: string;
  city: string;
  distance: string;
  availability: string;
  age: number;
  gender: string;
};

type DonorState = {
  donors: Donor[];
  loading: boolean;
};

const initialState: DonorState = {
  donors: [],
  loading: false,
};

const donorSlice = createSlice({
  name: 'donors',
  initialState,
  reducers: {
    setDonors: (state, action: PayloadAction<Donor[]>) => {
      state.donors = action.payload;
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setDonors, setLoading } = donorSlice.actions;
export default donorSlice.reducer;
