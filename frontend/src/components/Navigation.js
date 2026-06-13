import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navigation = () => {
  const navigate = useNavigate();
  const { admin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="dark" expand="lg" sticky="top" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-warning">
          📊 Lead Management CRM
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/dashboard" className="text-light">
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/leads" className="text-light">
              Leads
            </Nav.Link>
            <Nav.Link className="text-light">
              {admin?.username && <span>👤 {admin.username}</span>}
            </Nav.Link>
            <Nav.Link
              onClick={handleLogout}
              className="text-danger"
              style={{ cursor: 'pointer' }}
            >
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
