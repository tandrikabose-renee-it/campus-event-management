import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Chip,
  Divider,
} from "@mui/material";
import { useEvents } from "./EventContext";

export default function EventDetails() {
  const { id } = useParams();
  const { events } = useEvents();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Typography variant="h5" gutterBottom>
          Event not found.
        </Typography>
        <Button variant="contained" component={Link} to="/events">
          Back to Events
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Chip label={event.category} color="primary" sx={{ mb: 2 }} />
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {event.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Organized by {event.organizer}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: "grid", gap: 1, mb: 3 }}>
          <Typography>
            <strong>Date:</strong> {event.date}
          </Typography>
          <Typography>
            <strong>Time:</strong> {event.time}
          </Typography>
          <Typography>
            <strong>Venue:</strong> {event.venue}
          </Typography>
          <Typography>
            <strong>Available Capacity:</strong> {event.seats} seats
          </Typography>
        </Box>

        <Typography variant="body1" sx={{ mb: 4 }}>
          {event.description}
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to={`/register/${event.id}`}
          >
            Register for Event
          </Button>
          <Button variant="outlined" component={Link} to="/events">
            Back to All Events
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}