import React from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useEvents } from "./EventContext";

export default function HomePage() {
  const { events } = useEvents();
  const featuredEvents = events.slice(0, 3);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: "#eff6ff",
          py: 7,
          px: 2,
          textAlign: "center",
          borderBottom: "1px solid #dbeafe",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} color="#1e3a8a" gutterBottom>
            Campus Event Management System
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Discover upcoming fests, workshops, and cultural programs. Register in seconds and track all your campus activities in one place.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
            <Button variant="contained" size="large" component={Link} to="/events">
              Explore All Events
            </Button>
            <Button variant="outlined" size="large" component={Link} to="/student-dashboard">
              Student Dashboard
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Featured Events */}
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Featured Upcoming Events
        </Typography>
        <Grid container spacing={3}>
          {featuredEvents.map((event) => (
            <Grid item xs={12} md={4} key={event.id}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Chip label={event.category} color="primary" size="small" sx={{ mb: 1 }} />
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {event.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Date: {event.date} | {event.time}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    Venue: {event.venue}
                  </Typography>
                  <Typography variant="body2">{event.description}</Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" component={Link} to={`/events/${event.id}`}>
                    View Details
                  </Button>
                  <Button size="small" variant="contained" component={Link} to={`/register/${event.id}`}>
                    Register
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}