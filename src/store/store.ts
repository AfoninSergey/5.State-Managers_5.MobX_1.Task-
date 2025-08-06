import { combineReducers } from 'redux';
import { configureStore } from '@reduxjs/toolkit';

import { contactsApi, contactsSlice } from './reducers';

const reducer = combineReducers({
	contacts: contactsSlice.reducer,
	[contactsApi.reducerPath]: contactsApi.reducer
	
});

export const store = configureStore(
	{
		reducer,		
		middleware(getDefaultMiddleware) {
			return getDefaultMiddleware().concat(contactsApi.middleware)
		},
		
	}	
);

export type RootState = ReturnType<typeof reducer>;
