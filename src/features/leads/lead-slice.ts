import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FetchError, ILead } from "../../types/lead";

interface LeadsState {
  leads: ILead[];
  selectedLead: ILead | {};
  filter: string;
  search: string;
  isLoading: boolean;
  error: FetchError;
}
const initialLeadState: LeadsState = {
  leads: [],
  selectedLead: {},
  filter: "",
  search: "",
  isLoading: false,
  error: { status: false, errorInfo: "" },
};

const leadSlice = createSlice({
  name: "leads",
  initialState: initialLeadState,
  reducers: {
    fetchLeadsSuccess: (state, action: PayloadAction<ILead[]>) => {
      state.leads = action.payload;
      state.isLoading=false;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    fetchLeadsRequest:(state, action)=>{
      state.isLoading=true;
      state.error={status:false, errorInfo:""};
    },
    fetchLeadsFailure:(state, action:PayloadAction<FetchError>)=>{
      state.isLoading=false;
      state.error=action.payload
    }

  },
});

export const { fetchLeadsSuccess, fetchLeadsFailure, fetchLeadsRequest, setFilter, setSearch } = leadSlice.actions;
export const leadReducer = leadSlice.reducer;
