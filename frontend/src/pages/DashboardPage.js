import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, ListGroup, Alert } from 'react-bootstrap';
import { leadsAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const DashboardPage = () => {
  const [stats, setStats] = useState({
    total: 0,
    newLeads: 0,
    contacted: 0,
    converted: 0,
  });
  const [upcomingFollowUps, setUpcomingFollowUps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await leadsAPI.getDashboardStats();
      setStats(response.data.stats);
      setUpcomingFollowUps(response.data.upcomingFollowUps);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <Container>
          <p>Loading dashboard...</p>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <Container>
        {error && <Alert variant="danger">{error}</Alert>}

        <h1 className="mb-4">Dashboard</h1>

        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center shadow-sm border-0">
              <Card.Body>
                <h3 className="text-primary">{stats.total}</h3>
                <p className="text-muted">Total Leads</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm border-0">
              <Card.Body>
                <h3 className="text-info">{stats.newLeads}</h3>
                <p className="text-muted">New Leads</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm border-0">
              <Card.Body>
                <h3 className="text-warning">{stats.contacted}</h3>
                <p className="text-muted">Contacted</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm border-0">
              <Card.Body>
                <h3 className="text-success">{stats.converted}</h3>
                <p className="text-muted">Converted</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col lg={6}>
            <Card className="shadow-sm border-0">
              <Card.Header className="bg-primary text-white">
                📅 Upcoming Follow-Ups
              </Card.Header>
              <Card.Body>
                {upcomingFollowUps.length > 0 ? (
                  <ListGroup variant="flush">
                    {upcomingFollowUps.map((followUp) => (
                      <ListGroup.Item key={followUp._id}>
                        <strong>{followUp.name}</strong>
                        <br />
                        <small className="text-muted">
                          📅 {new Date(followUp.followUpDate).toLocaleString()}
                        </small>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                ) : (
                  <p className="text-muted">No upcoming follow-ups</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};
