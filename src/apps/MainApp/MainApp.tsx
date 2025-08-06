import { useEffect } from 'react';
import './MainApp.scss';
import { ThemeProvider } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from 'src/components/Layout';
import {
	ContactListPage,
	GroupPage,
	ContactPage,
	FavoritListPage,
	GroupListPage
} from 'src/pages';
import { Spinner } from 'src/components/Spinner';
import {
	setContacts,
	useGetAllContactsQuery,
	useGetGroupContactsQuery
} from 'src/store/reducers';
import { useDispatch } from 'react-redux';

export const MainApp = () => {
	const dispatch = useDispatch();
	const { data: allContacts, isSuccess: isContactsSuccess } =
		useGetAllContactsQuery();
	const { data: groupContacts, isSuccess: isGroupSuccess } =
		useGetGroupContactsQuery();

	useEffect(() => {
		if (isContactsSuccess && isGroupSuccess && allContacts && groupContacts) {
			dispatch(setContacts({ allContacts, groupContacts }));
		}
	}, [allContacts, groupContacts, isContactsSuccess, isGroupSuccess, dispatch]);

	if (!isContactsSuccess || !isGroupSuccess || !allContacts || !groupContacts)
		return <Spinner />;

	return (
		<ThemeProvider
			breakpoints={['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs']}
			minBreakpoint="xxs"
		>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Layout />}>
						<Route index element={<ContactListPage />} />
						<Route path="contact">
							<Route index element={<ContactListPage />} />
							<Route path=":contactId" element={<ContactPage />} />
						</Route>
						<Route path="groups">
							<Route index element={<GroupListPage />} />
							<Route path=":groupId" element={<GroupPage />} />
						</Route>
						<Route path="favorit" element={<FavoritListPage />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</ThemeProvider>
	);
};
