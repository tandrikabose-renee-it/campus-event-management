import React from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useEvents } from "./EventContext";

export default function MyRegistrations() {
  const { registrations, cancelRegistration } = useEvents();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Registrations
      </Typography>

      {registrations.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            You have not registered for any events yet.
          </Typography>
          <Button variant="contained" component={Link} to="/events">
            Browse Events
          </Button>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ bgcolor: "#f1f5f9" }}>
              <TableRow>
                <TableCell><strong>Reg ID</strong></TableCell>
                <TableCell><strong>Event</strong></TableCell>
                <TableCell><strong>Student</strong></TableCell>
                <TableCell><strong>Date & Venue</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Action</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {registrations.map((reg) => (
                <TableRow key={reg.regId}>
                  <TableCell>{reg.regId}</TableCell>
                  <TableCell>{reg.eventTitle}</TableCell>
                  <TableCell>
                    {reg.studentName} ({reg.rollNumber})
                  </TableCell>
                  <TableCell>
                    {reg.eventDate} — {reg.eventVenue}
                  </TableCell>
                  <TableCell>
                    <Chip label={reg.status} color="success" size="small" />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => cancelRegistration(reg.regId)}
                    >
                      Cancel
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}