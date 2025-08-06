import { makeAutoObservable } from 'mobx';
import { api } from 'src/api';
import { ContactDto, GroupContactsDto } from 'src/types/dto';

interface ContactsStore {
	allContacts: ContactDto[];
	groupContacts: GroupContactsDto[];
	getContacts: () => Generator<Promise<ContactDto[]>, void, ContactDto[]>;
	getGroupContacts: () => Generator<
		Promise<GroupContactsDto[]>,
		void,
		GroupContactsDto[]
	>;
	contactById: (contactId: string | undefined) => ContactDto | undefined;
	contactsByIds: (group: GroupContactsDto | undefined) => ContactDto[];
	favoriteContacts: ContactDto[];
	groupById: (groupId: string | undefined) => GroupContactsDto | undefined;
}

export const contactsStore: ContactsStore = makeAutoObservable({
	allContacts: [] as ContactDto[],
	groupContacts: [] as GroupContactsDto[],

	
	*getContacts() {
		const contacts: ContactDto[] = yield api.getAllContacts();

		if (contacts) {
			this.allContacts = contacts;
		}
	},
	*getGroupContacts() {
		const groupContacts: GroupContactsDto[] = yield api.getGroupContacts();

		if (groupContacts) {
			this.groupContacts = groupContacts;
		}
	},
	get contactById() {
		return (contactId: string | undefined): ContactDto | undefined => {
			return this.allContacts.find((contact) => contact.id === contactId);
		};
	},
	get contactsByIds() {
		return (group: GroupContactsDto | undefined): ContactDto[] => {
			if (group) {
				return this.allContacts.filter(({ id }) => group.contactIds.includes(id));
			}
			return [];
		};
	},
	get favoriteContacts() {
		return this.allContacts.slice(0, 5);
	},
	get groupById() {
		return (groupId: string | undefined): GroupContactsDto | undefined => {
			return this.groupContacts.find((group) => group.id === groupId);
		};
	}
});
