import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button, Table, Modal, Alert, Badge } from 'react-bootstrap';
import { leadsAPI } from '../services/api';
import { Navigation } from '../components/Navigation';

export const LeadsPage = () => {
  const [leads, setLeads] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    source: '',
  });
  const [pagination, setPagination] = useState({});
  const [selectedLead, setSelectedLead] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, [page, status, search]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await leadsAPI.getAll({
        page,
        limit: 10,
        status: status || undefined,
        search: search || undefined,
      });
      setLeads(response.data.leads);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    try {
      await leadsAPI.create(formData);
      setShowModal(false);
      setFormData({ name: '', email: '', phone: '', source: '' });
      fetchLeads();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create lead');
    }
  };

  const handleDeleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadsAPI.delete(id);
        fetchLeads();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete lead');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await leadsAPI.update(id, { status: newStatus });
      fetchLeads();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update lead');
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      'New': 'info',
      'Contacted': 'warning',
      'Converted': 'success',
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  return (
    <>
      <Navigation />
      <Container fluid className="p-4">
        {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}

        <Row className="mb-4 align-items-center">
          <Col md={4}>
            <h1>Leads Management</h1>
          </Col>
          <Col md={4}>
            <Form.Control
              type="text"
              placeholder="Search by name, email, or source..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </Col>
          <Col md={2}>
            <Form.Select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Converted">Converted</option>
            </Form.Select>
          </Col>
          <Col md={2}>
            <Button variant="success" onClick={() => setShowModal(true)}>
              + Add Lead
            </Button>
          </Col>
        </Row>

        {loading ? (
          <p>Loading leads...</p>
        ) : leads.length > 0 ? (
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead className="bg-dark text-white">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Created Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id}>
                    <td
                      style={{ cursor: 'pointer', color: 'blue' }}
                      onClick={() => setSelectedLead(lead)}
                    >
                      <strong>{lead.name}</strong>
                    </td>
                    <td>{lead.email}</td>
                    <td>{lead.phone}</td>
                    <td>{lead.source}</td>
                    <td>
                      <Form.Select
                        size="sm"
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Converted">Converted</option>
                      </Form.Select>
                    </td>
                    <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteLead(lead._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <Alert variant="info">No leads found</Alert>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="d-flex justify-content-center gap-2 mt-4">
            <Button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              variant="outline-primary"
            >
              Previous
            </Button>
            <span className="align-self-center">
              Page {page} of {pagination.pages}
            </span>
            <Button
              disabled={page === pagination.pages}
              onClick={() => setPage(page + 1)}
              variant="outline-primary"
            >
              Next
            </Button>
          </div>
        )}

        {/* Add Lead Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Add New Lead</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleAddLead}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Source</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  placeholder="e.g., Website, Referral, LinkedIn"
                  required
                />
              </Form.Group>
              <Button variant="primary" type="submit" className="w-100">
                Add Lead
              </Button>
            </Form>
          </Modal.Body>
        </Modal>

        {/* Lead Details Modal */}
        {selectedLead && (
          <LeadDetailsModal
            lead={selectedLead}
            onClose={() => setSelectedLead(null)}
            onUpdate={fetchLeads}
          />
        )}
      </Container>
    </>
  );
};

const LeadDetailsModal = ({ lead, onClose, onUpdate }) => {
  const [notes, setNotes] = useState(lead.notes || []);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Status and follow-up date update states
  const [status, setStatus] = useState(lead.status || 'New');
  const [followUpDate, setFollowUpDate] = useState(
    lead.followUpDate ? new Date(lead.followUpDate).toISOString().slice(0, 16) : ''
  );
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleAddNote = async () => {
    if (!newNote.trim()) return;

    try {
      setLoading(true);
      const response = await leadsAPI.addNote(lead._id, { text: newNote });
      setNewNote('');
      setNotes(response.data.lead.notes || []);
      onUpdate();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add note');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      await leadsAPI.deleteNote(lead._id, noteId);
      setNotes(notes.filter((n) => n._id !== noteId));
      onUpdate();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete note');
    }
  };

  const handleUpdateLeadDetails = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      setSaveSuccess(false);
      await leadsAPI.update(lead._id, {
        status,
        followUpDate: followUpDate || null,
      });
      setSaveSuccess(true);
      onUpdate();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update lead details');
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadgeVariant = (statusName) => {
    const variants = {
      'New': 'info',
      'Contacted': 'warning',
      'Converted': 'success',
    };
    return variants[statusName] || 'secondary';
  };

  return (
    <Modal show={true} onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{lead.name} - Lead Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
        {saveSuccess && <Alert variant="success" onClose={() => setSaveSuccess(false)} dismissible>Lead updated successfully!</Alert>}

        <Row className="mb-4">
          <Col md={6}>
            <p>
              <strong>Email:</strong> {lead.email}
            </p>
            <p>
              <strong>Phone:</strong> {lead.phone}
            </p>
            <p>
              <strong>Source:</strong> {lead.source}
            </p>
          </Col>
          <Col md={6}>
            <p>
              <strong>Status:</strong> <Badge bg={getStatusBadgeVariant(lead.status)}>{lead.status}</Badge>
            </p>
            <p>
              <strong>Follow-Up Date:</strong> {lead.followUpDate ? new Date(lead.followUpDate).toLocaleString() : 'Not scheduled'}
            </p>
            <p>
              <strong>Created:</strong> {new Date(lead.createdAt).toLocaleDateString()}
            </p>
          </Col>
        </Row>

        <hr />

        <h5>🔄 Update Status & Follow-Up</h5>
        <Form onSubmit={handleUpdateLeadDetails} className="mb-4">
          <Row className="align-items-end">
            <Col md={5}>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={5}>
              <Form.Group>
                <Form.Label>Follow-Up Date</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={2}>
              <Button type="submit" variant="primary" className="w-100" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </Col>
          </Row>
        </Form>

        <hr />

        <h5>📝 Notes</h5>
        <div className="mb-3" style={{ maxHeight: '250px', overflowY: 'auto' }}>
          {notes.length > 0 ? (
            notes.map((note) => (
              <div
                key={note._id}
                className="bg-light p-2 mb-2 d-flex justify-content-between align-items-start"
              >
                <div>
                  <p className="mb-1">{note.text}</p>
                  <small className="text-muted">
                    {new Date(note.createdAt).toLocaleString()}
                  </small>
                </div>
                <Button
                  variant="sm"
                  className="btn-close ms-2"
                  style={{ fontSize: '0.65rem' }}
                  onClick={() => handleDeleteNote(note._id)}
                />
              </div>
            ))
          ) : (
            <p className="text-muted">No notes yet</p>
          )}
        </div>

        <Form.Group>
          <Form.Label>Add Note</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Enter a note..."
          />
        </Form.Group>
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant="primary"
          onClick={handleAddNote}
          disabled={loading || !newNote.trim()}
        >
          {loading ? 'Adding...' : 'Add Note'}
        </Button>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
