import axios from "axios";
import { call, put, takeLatest } from "redux-saga/effects";
import { BASE_URL } from "../../constants.ts/constants";
import { ILead } from "../../types/lead";
import { fetchLeadsFailure, fetchLeadsRequest, fetchLeadsSuccess } from "./lead-slice";

const fetchLeads = async (url: string) => {
  const response = await axios.get(BASE_URL + url);
  if (response.data) {
    return response.data;
  }
};

export function* fetchLeadWorker(action:{type:string, payload:string}) {
  try {
    const leads: ILead[] = yield call(fetchLeads, action.payload);
    yield put(fetchLeadsSuccess(leads));
  } catch (error) {
    yield put(fetchLeadsFailure({ status: true, errorInfo: "Error fetching data" }));
  }
}

export function* leadsSaga() {
    yield takeLatest(fetchLeadsRequest.type, fetchLeadWorker);
  }