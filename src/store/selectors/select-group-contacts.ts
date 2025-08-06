import { RootState } from "../store";
export const selectGroupContacts = (state: RootState) => state.contacts.groupContacts;
