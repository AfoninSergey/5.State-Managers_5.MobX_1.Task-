import { observer } from 'mobx-react-lite';
import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { contactsStore } from 'src/store';


export const GroupListPage = observer(() => {	
	const groupContacts = contactsStore.groupContacts
	return (
		<Row xxl={4}>
			{groupContacts.map((groupContacts) => (
				<Col key={groupContacts.id}>
					<GroupContactsCard groupContacts={groupContacts} withLink />
				</Col>
			))}
		</Row>
	);
});
