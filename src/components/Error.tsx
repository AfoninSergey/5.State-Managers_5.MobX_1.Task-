import { Container, Alert, Button } from 'react-bootstrap';

export const ErrorMessage = () => {
	return (
		<Container
			className="d-flex flex-column justify-content-center align-items-center"
			style={{ minHeight: '100vh' }}
		>
			<Alert variant="danger" className="text-center">
				<Alert.Heading>Что-то пошло не так...</Alert.Heading>
				<p>Попробуйте перезагрузить страницу</p>
				<Button variant="outline-danger" onClick={() => window.location.reload()}>
					Перезагрузить
				</Button>
			</Alert>
		</Container>
	);
};
