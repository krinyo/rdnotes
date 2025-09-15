import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Card, Container, Row, Col } from 'react-bootstrap';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const NoteList = () => {
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        axios.get(`${BACKEND_URL}/notes/`)
            .then(response => {
                setNotes(response.data);
            })
            .catch(error => {
                console.error('Ошибка при получении заметок:', error);
            });
    }, []);

    return (
        <Container>
            <h2 className="my-4 text-center">All Notes</h2>
            <Link to="/notes/create" className="btn btn-primary mb-3">Create Note</Link>
            <Row xs={1} md={2} lg={3} className="g-4">
                {notes.length === 0 ? (
                    <Col className="text-center text-muted">No notes found.</Col>
                ) : (
                    notes.map(note => (
                        <Col key={note.id}>
                            <Card className="shadow-sm">
                                <Card.Body>
                                    <Card.Title>
                                        <Link to={`/notes/${note.id}`} className="text-decoration-none">
                                            {note.title}
                                        </Link>
                                    </Card.Title>
                                    <Card.Text>
                                        {note.content.substring(0, 100) + '...'}
                                    </Card.Text>
                                    <Link to={`/notes/${note.id}`} className="btn btn-sm btn-outline-info">
                                        View
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                )}
            </Row>
        </Container>
    );
};

export default NoteList;