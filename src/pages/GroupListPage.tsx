import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { useAppSelector } from 'src/hooks';
import { selectGroupContacts } from 'src/store/selectors';

export const GroupListPage = () => {
	const groupContacts = useAppSelector(selectGroupContacts);
	return (
		<Row xxl={4}>
			{groupContacts.map((groupContacts) => (
				<Col key={groupContacts.id}>
					<GroupContactsCard groupContacts={groupContacts} withLink />
				</Col>
			))}
		</Row>
	);
};
