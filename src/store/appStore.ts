import { makeAutoObservable } from 'mobx';

export const appStore = makeAutoObservable({
	isLoading: false,
	error: false,

	setIsLoading() {
		this.isLoading = true;
		this.error = false;
	},
	setError() {
		this.isLoading = false;
		this.error = true;
	},
	reset() {
		this.isLoading = false;
		this.error = false;
	}
});
