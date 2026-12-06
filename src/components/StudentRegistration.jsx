import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  Box,
} from "@mui/material";
import { useEvents } from "./EventContext";

export default function StudentRegistration() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { events, registerForEvent } = useEvents();

  const [selectedEventId, setSelectedEventId] = useState(
    eventId || (events[0]?.id ?? "")
  );
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [department, setDepartment] = useState("BCA");
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosenEvent = events.find((ev) => ev.id === selectedEventId);
    if (!chosenEvent) return;

    const result = registerForEvent({
      eventId: chosenEvent.id,
      eventTitle: chosenEvent.title,
      eventDate: chosenEvent.date,
      eventVenue: chosenEvent.venue,
      studentName,
      studentEmail,
      rollNumber,
      department,
    });

    if (result.success) {
      setFeedback({ type: "success", text: result.message });
      setTimeout(() => navigate("/my-registrations"), 1200);
    } else {
      setFeedback({ type: "error", text: result.message });
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Student Event Registration
        </Typography>

        {feedback && (
          <Alert severity={feedback.type} sx={{ mb: 2 }}>
            {feedback.text}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2.5 }}>
          <TextField
            select
            label="Select Event"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            required
          >
            {events.map((ev) => (
              <MenuItem key={ev.id} value={ev.id}>
                {ev.title} ({ev.date})
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Full Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
          />

          <TextField
            label="University Email"
            type="email"
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
            required
          />

          <TextField
            label="Student ID / Roll Number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            required
          />

          <TextField
            select
            label="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <MenuItem value="BCA">BCA</MenuItem>
            <MenuItem value="MCA">MCA</MenuItem>
            <MenuItem value="B.Tech CSE">B.Tech CSE</MenuItem>
            <MenuItem value="BBA">BBA</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </TextField>

          <Button type="submit" variant="contained" size="large">
            Confirm Registration
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}