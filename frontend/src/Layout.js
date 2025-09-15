// frontend/src/Layout.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const Layout = ({ children }) => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
                <Container>
                    <Navbar.Brand as={LinkContainer} to="/notes">
                        <span className="text-info font-weight-bold">Notes App</span>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            <LinkContainer to="/notes">
                                <Nav.Link>All Notes</Nav.Link>
                            </LinkContainer>
                            <LinkContainer to="/notes/create">
                                <Nav.Link>Create Note</Nav.Link>
                            </LinkContainer>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Container className="flex-grow-1 my-4">
                {children}
            </Container>
            <footer className="bg-dark text-white text-center p-3 mt-auto">
                <p className="mb-0 text-secondary">© 2025 Notes App. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;