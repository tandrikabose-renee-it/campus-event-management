import React from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useEvents } from "./EventContext";

export default function StudentDashboard() {
  const { events, registrations } = useEvents();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Student Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6}>
          <Paper sx={{ p: 3, bgcolor: "#eff6ff" }}>
            <Typography variant="subtitle1" color="text.secondary">
              Total Upcoming Campus Events
            </Typography>
            <Typography variant="h3" fontWeight={700} color="#1e3a8a">
              {events.length}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Paper sx={{ p: 3, bgcolor: "#ecfdf5" }}>
            <Typography variant="subtitle1" color="text.secondary">
              My Registered Events
            </Typography>
            <Typography variant="h3" fontWeight={700} color="#065f46">
              {registrations.length}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Quick Actions & Recent Registrations */}
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2, flexWrap: "wrap", gap: 1 }}>
          <Typography variant="h6" fontWeight={600}>
            Recent Registrations
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button variant="contained" size="small" component={Link} to="/register">
              Register New Event
            </Button>
            <Button variant="outlined" size="small" component={Link} to="/my-registrations">
              View All
            </Button>
          </Box>
        </Box>

        {registrations.length === 0 ? (
          <Typography color="text.secondary">No registrations recorded yet.</Typography>
        ) : (
          <List>
            {registrations.slice(0, 5).map((reg, idx) => (
              <React.Fragment key={reg.regId}>
                <ListItem>
                  <ListItemText
                    primary={reg.eventTitle}
                    secondary={`ID: ${reg.regId} | Date: ${reg.eventDate} | Venue: ${reg.eventVenue}`}
                  />
                </ListItem>
                {idx < registrations.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>
    </Container>
  );
}