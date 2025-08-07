const BASE_URL = 'https://22f521cdeac381b2.mokky.dev/';

class Api {
	async getAllContacts() {
		const allContacts = await this.fetchQuery('all-contacts');

		return allContacts;
	}
	async getGroupContacts() {
		const groupContacts = await this.fetchQuery('group-contacts');
    
        return groupContacts;
	}

	async fetchQuery(url: string) {
		return fetch(`${BASE_URL}/${url}`).then((response) => response.json()).catch(error => console.error(error));
	}
}

export const api = new Api();
