import { GroupContactsDto } from 'src/types/dto';
import { RootState } from '../store';

export const selectContactsByIds =
	(group: GroupContactsDto | undefined) => (state: RootState) => {
		if (group) {
			return state.contacts.allContacts.filter(({ id }) =>
				group.contactIds.includes(id)
			);
		}
		return [];
	};
