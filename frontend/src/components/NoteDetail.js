import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Container, Card } from 'react-bootstrap';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const NoteDetail = () => {
    const { id } = useParams();
    const [note, setNote] = useState(null);

    useEffect(() => {
        axios.get(`${BACKEND_URL}/notes/${id}`)
            .then(response => {
                setNote(response.data);
            })
            .catch(error => {
                console.error('Ошибка при получении заметки:', error);
            });
    }, [id]);

    if (!note) {
        return <div>Загрузка...</div>;
    }

    return (
        <Container>
            <Card className="shadow-lg my-5">
                <Card.Body>
                    <Card.Title className="display-4">{note.title}</Card.Title>
                    <hr />
                    <Card.Text className="lead">
                        {note.content}
                    </Card.Text>
                    <Link to="/notes" className="btn btn-outline-secondary mt-3">
                        ← Back to all notes
                    </Link>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default NoteDetail;