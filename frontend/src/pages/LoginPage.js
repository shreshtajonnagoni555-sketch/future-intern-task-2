import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isRegister) {
        // Registration Flow
        const response = await authAPI.register(formData);
        const { token, admin } = response.data;
        setSuccess('Registration successful! Logging in...');
        setTimeout(() => {
          login(admin, token);
          navigate('/dashboard');
        }, 1500);
      } else {
        // Login Flow
        const response = await authAPI.login({
          email: formData.email,
          password: formData.password,
        });
        const { token, admin } = response.data;
        login(admin, token);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please check if backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <Container style={{ maxWidth: '500px' }}>
        <Card className="shadow-lg">
          <Card.Body className="p-5">
            <h1 className="text-center mb-4">📊 Lead Management CRM</h1>
            <h2 className="text-center mb-4 h4">{isRegister ? 'Admin Registration' : 'Admin Login'}</h2>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit}>
              {isRegister && (
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                  />
                </Form.Group>
              )}

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                className="w-100 mb-3"
                disabled={loading}
              >
                {loading 
                  ? (isRegister ? 'Registering...' : 'Logging in...') 
                  : (isRegister ? 'Register' : 'Login')}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <Button 
                variant="link" 
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError('');
                  setSuccess('');
                }}
              >
                {isRegister 
                  ? 'Already have an account? Login' 
                  : "Don't have an account? Register"}
              </Button>
            </div>

            {!isRegister && (
              <p className="text-center text-muted mt-4">
                Demo Credentials:
                <br />
                Email: admin@example.com
                <br />
                Password: password123
              </p>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};
