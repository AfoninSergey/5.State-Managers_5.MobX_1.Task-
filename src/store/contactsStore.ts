import { makeAutoObservable } from 'mobx';
import { api } from 'src/api';
import { ContactDto, GroupContactsDto } from 'src/types/dto';
import { appStore } from './appStore';

interface ContactsStore {
	allContacts: ContactDto[];
	filteredContacts: ContactDto[];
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
	clearFilters: () => void;
	searchContacts: (name: string) => void;
	filterByGroup: (groupId: GroupContactsDto['id']) => void;
}

export const contactsStore: ContactsStore = makeAutoObservable({
	allContacts: [] as ContactDto[],
	filteredContacts: [] as ContactDto[],
	groupContacts: [] as GroupContactsDto[],

	clearFilters() {
		this.filteredContacts = this.allContacts;
	},
	searchContacts(name: string) {
		this.filteredContacts = this.allContacts.filter((contact) =>
			contact.name.toLocaleLowerCase().includes(name.toLocaleLowerCase())
		);
	},
	filterByGroup(groupId: GroupContactsDto['id']) {
		const groupContact = this.groupContacts.find((group) => group.id === groupId);

		if (groupContact) {
			this.filteredContacts = this.filteredContacts.filter((contact) =>
				groupContact.contactIds.includes(contact.id)
			);
		}
	},
	*getContacts() {
		appStore.setIsLoading();
		const response: ContactDto[] | { error: string } = yield api.getAllContacts();
		if ('error' in response) {
			appStore.setError();
		} else {
			this.allContacts = response;
			this.filteredContacts = response;
			appStore.reset();
		}
	},
	*getGroupContacts() {
		appStore.setIsLoading();
		const response: GroupContactsDto[] | { error: string } =
			yield api.getGroupContacts();
		if ('error' in response) {
			appStore.setError();
		} else {
			this.groupContacts = response;
			appStore.reset();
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
