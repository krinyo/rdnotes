import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button } from 'react-bootstrap';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const NoteCreate = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post(`${BACKEND_URL}/notes/`, { title, content })
            .then(() => {
                navigate('/notes'); // Перенаправляем на страницу со списком заметок
            })
            .catch(error => {
                console.error('Ошибка при создании заметки:', error);
            });
    };

    return (
        <Container>
            <h2 className="my-4 text-center">Create a New Note</h2>
            <Form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm">
                <Form.Group className="mb-3" controlId="formNoteTitle">
                    <Form.Label>Title</Form.Label>
                    <Form.Control 
                        type="text" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formNoteContent">
                    <Form.Label>Content</Form.Label>
                    <Form.Control 
                        as="textarea" 
                        rows={5} 
                        value={content} 
                        onChange={(e) => setContent(e.target.value)} 
                    />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">
                    Save Note
                </Button>
            </Form>
        </Container>
    );
};

export default NoteCreate;