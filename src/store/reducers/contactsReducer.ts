import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { ContactDto, GroupContactsDto } from 'src/types/dto';

const initialState = {
	allContacts: [
		{
			id: '',
			address: '',
			birthday: '',
			name: '',
			phone: '',
			photo: ''
		}
	],
	filteredContacts: [
		{
			id: '',
			address: '',
			birthday: '',
			name: '',
			phone: '',
			photo: ''
		}
	],
	groupContacts: [
		{
			id: '',
			name: '',
			description: '',
			photo: '',
			contactIds: ['']
		}
	]
};

export const contactsSlice = createSlice({
	name: 'contacts',
	initialState,
	reducers: {
		setContacts(
			state,
			action: PayloadAction<{
				allContacts: ContactDto[];
				groupContacts: GroupContactsDto[];
			}>
		) {
			state.allContacts = action.payload.allContacts;
			state.filteredContacts = action.payload.allContacts;
			state.groupContacts = action.payload.groupContacts;
		},

		searchContacts(state, action: PayloadAction<ContactDto['name']>) {
			const name = action.payload.toLowerCase();

			state.filteredContacts = state.allContacts.filter((contact) =>
				contact.name.toLocaleLowerCase().includes(name)
			);
		},

		filterByGroup(state, action: PayloadAction<GroupContactsDto['id']>) {
			const groups = state.groupContacts.find(
				(group) => group.id === action.payload
			);

			if (groups) {
				state.filteredContacts = state.filteredContacts.filter((contact) =>
					groups.contactIds.includes(contact.id)
				);
			}
		},

		clearFilters(state) {
			state.filteredContacts = state.allContacts;
		}
	}	
});

export const contactsApi = createApi({
	reducerPath: 'contactsApi',
	baseQuery: fetchBaseQuery({ baseUrl: 'https://22f521cdeac381b2.mokky.dev/' }),
	endpoints: (builder) => ({
		getAllContacts: builder.query<ContactDto[], void>({
			query: () => 'all-contacts'
		}),
		getGroupContacts: builder.query<GroupContactsDto[], void>({
			query: () => 'group-contacts'
		})
	})
});

export const { clearFilters, filterByGroup, searchContacts, setContacts } =
	contactsSlice.actions;

export const { useGetAllContactsQuery, useGetGroupContactsQuery } = contactsApi;
