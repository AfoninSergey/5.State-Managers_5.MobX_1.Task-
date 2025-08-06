import { RootState } from '../store';
export const selectGroupById =
	(groupId: string | undefined) => (state: RootState) =>
		state.contacts.groupContacts.find(({ id }) => id === groupId)
	
