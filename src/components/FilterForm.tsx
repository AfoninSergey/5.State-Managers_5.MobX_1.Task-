import { Formik } from 'formik';
import { Col, Form, InputGroup, Row } from 'react-bootstrap';
import { contactsStore } from 'src/store';
import { observer } from 'mobx-react-lite';

export interface FilterFormValues {
	name: string;
	groupId: string;
}

export const FilterForm = observer(() => {
	const groupContacts = contactsStore.groupContacts;
	
	const onSubmit = (fv: Partial<FilterFormValues>) => {
		contactsStore.clearFilters()

		if (fv.name) {
			contactsStore.searchContacts(fv.name)
		}
		if (fv.groupId) {
			contactsStore.filterByGroup(fv.groupId)
		}
	};

	return (
		<Formik initialValues={{}} onSubmit={onSubmit}>
			{({ handleChange, handleSubmit }) => (
				<Form onSubmit={handleSubmit} onChange={handleSubmit}>
					<Row xxl={4} className="g-4">
						<Col>
							<InputGroup className="mb-3">
								<Form.Control
									id={'name'}
									name={'name'}
									onChange={handleChange}
									placeholder="name"
									aria-label="name"
								/>
							</InputGroup>
						</Col>
						<Col>
							<Form.Select
								id={'groupId'}
								name={'groupId'}
								aria-label="Поиск по группе"
								onChange={handleChange}
							>
								<option>Open this select menu</option>
								{groupContacts.map((groupContact) => (
									<option value={groupContact.id} key={groupContact.id}>
										{groupContact.name}
									</option>
								))}
							</Form.Select>
						</Col>
					</Row>
				</Form>
			)}
		</Formik>
	);
});
