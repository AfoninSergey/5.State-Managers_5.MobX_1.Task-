import { RootState } from '../store';
export const selectContactById =
	(contactId: string | undefined) => (state: RootState) =>
		state.contacts.allContacts.find(({ id }) => id === contactId);
