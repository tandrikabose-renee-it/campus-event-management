import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";
import { EventProvider } from "./EventContext";
import Navbar from "./Navbar";

// Lazy-loaded route modules
const HomePage = lazy(() => import("./HomePage"));
const AllEvents = lazy(() => import("./AllEvents"));
const EventDetails = lazy(() => import("./EventDetails"));
const StudentRegistration = lazy(() => import("./StudentRegistration"));
const MyRegistrations = lazy(() => import("./MyRegistrations"));
const StudentDashboard = lazy(() => import("./StudentDashboard"));
const AdminDashboard = lazy(() => import("./AdminDashboard"));

function LoadingFallback() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "50vh",
        gap: 2,
      }}
    >
      <CircularProgress />
      <Typography color="text.secondary">Loading module...</Typography>
    </Box>
  );
}

export default function CampusEventApp() {
  return (
    <EventProvider>
      <BrowserRouter>
        <Navbar />
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<AllEvents />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/register" element={<StudentRegistration />} />
            <Route path="/register/:eventId" element={<StudentRegistration />} />
            <Route path="/my-registrations" element={<MyRegistrations />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </EventProvider>
  );
}