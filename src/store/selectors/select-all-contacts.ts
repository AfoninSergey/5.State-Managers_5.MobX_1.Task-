import { RootState } from "../store";

export const selectAllContacts  = (state: RootState) => state.contacts.filteredContacts
