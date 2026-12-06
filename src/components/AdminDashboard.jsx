import React, { useState } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
} from "@mui/material";
import { useEvents } from "./EventContext";

const EMPTY_FORM = {
  title: "",
  category: "Technical",
  date: "",
  time: "",
  venue: "",
  organizer: "",
  seats: 100,
  description: "",
};

export default function AdminDashboard() {
  const { events, registrations, addEvent, updateEvent, deleteEvent } = useEvents();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateEvent({ ...formData, id: editingId, seats: Number(formData.seats) });
      setEditingId(null);
    } else {
      addEvent({ ...formData, seats: Number(formData.seats) });
    }
    setFormData(EMPTY_FORM);
  };

  const handleEditClick = (event) => {
    setEditingId(event.id);
    setFormData(event);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Admin Dashboard
      </Typography>

      {/* Stats Overview */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={4}>
          <Paper sx={{ p: 2.5, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">Total Events</Typography>
            <Typography variant="h4" fontWeight={700}>{events.length}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={4}>
          <Paper sx={{ p: 2.5, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">Total Registrations</Typography>
            <Typography variant="h4" fontWeight={700}>{registrations.length}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Add / Edit Event Form */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          {editingId ? "Edit Event" : "Create New Event"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Event Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {["Technical", "Cultural", "Workshop", "Sports", "Seminar"].map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="date"
                label="Date"
                name="date"
                InputLabelProps={{ shrink: true }}
                value={formData.date}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Time (e.g., 10:00 AM)"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                label="Seat Capacity"
                name="seats"
                value={formData.seats}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Venue"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Organizer"
                name="organizer"
                value={formData.organizer}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Event Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", gap: 2 }}>
              <Button type="submit" variant="contained">
                {editingId ? "Update Event" : "Add Event"}
              </Button>
              {editingId && (
                <Button variant="outlined" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              )}
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Manage Events Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: "#f1f5f9" }}>
            <TableRow>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Venue</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {events.map((ev) => (
              <TableRow key={ev.id}>
                <TableCell>{ev.title}</TableCell>
                <TableCell>{ev.category}</TableCell>
                <TableCell>{ev.date}</TableCell>
                <TableCell>{ev.venue}</TableCell>
                <TableCell>
                  <Button size="small" onClick={() => handleEditClick(ev)}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => deleteEvent(ev.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}