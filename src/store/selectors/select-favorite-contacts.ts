import { RootState } from '../store';
export const selectFavoriteContacts = (state: RootState) =>
	state.contacts.allContacts.slice(0, 5)
