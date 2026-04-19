import { configureStore } from "@reduxjs/toolkit";
import { leadReducer } from "../features/leads/lead-slice";
import { themeReducer } from "../features/theme/theme-slice";
import createSagaMiddleware from 'redux-saga';
import { leadsSaga } from "../features/leads/lead-saga";

const sagaMiddleware= createSagaMiddleware()

export const store = configureStore({
  reducer: {
    lead: leadReducer,
    theme: themeReducer,
  }, 
  middleware:(getDefaultMiddleware)=> {
      return getDefaultMiddleware({thunk:false}).concat([sagaMiddleware])
  }, 
});

sagaMiddleware.run(leadsSaga)

export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch= typeof store.dispatch;
