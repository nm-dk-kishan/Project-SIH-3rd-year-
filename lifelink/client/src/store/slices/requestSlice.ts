import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type RequestItem = {
  id: string;
  patientName: string;
  bloodGroup: string;
  units: number;
  hospital: string;
  location: string;
  urgency: string;
  status: string;
};

type RequestState = {
  requests: RequestItem[];
  emergencyRequests: RequestItem[];
};

const initialState: RequestState = {
  requests: [],
  emergencyRequests: [],
};

const requestSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    setRequests: (state, action: PayloadAction<RequestItem[]>) => {
      state.requests = action.payload;
    },
    setEmergencyRequests: (state, action: PayloadAction<RequestItem[]>) => {
      state.emergencyRequests = action.payload;
    },
  },
});

export const { setRequests, setEmergencyRequests } = requestSlice.actions;
export default requestSlice.reducer;
