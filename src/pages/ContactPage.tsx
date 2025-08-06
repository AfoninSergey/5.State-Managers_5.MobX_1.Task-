import { observer } from 'mobx-react-lite';
import { FC } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { contactsStore } from 'src/store';


export const ContactPage: FC = observer(() => {
	const { contactId } = useParams<{ contactId: string }>();	
	const contact = contactsStore.contactById(contactId)
	return (
		<Row xxl={3}>
			<Col className={'mx-auto'}>
				{contact ? <ContactCard contact={contact} /> : <Empty />}
			</Col>
		</Row>
	);
});
