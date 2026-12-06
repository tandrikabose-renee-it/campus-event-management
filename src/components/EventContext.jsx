import React, { createContext, useContext, useState, useEffect } from "react";

const EventContext = createContext();

const INITIAL_EVENTS = [
  {
    id: "1",
    title: "Annual Tech Fest: Technovision 2026",
    category: "Technical",
    date: "2026-12-18",
    time: "10:00 AM",
    venue: "Main Auditorium",
    organizer: "Department of Computer Application",
    seats: 150,
    description:
      "A full-day coding hackathon, AI project exhibition, and technical quiz competition for undergraduate and postgraduate students.",
  },
  {
    id: "2",
    title: "Cultural Night & Music Fiesta",
    category: "Cultural",
    date: "2026-12-22",
    time: "05:30 PM",
    venue: "Open Air Amphitheatre",
    organizer: "Student Cultural Committee",
    seats: 300,
    description:
      "Live band performances, classical and contemporary dance showcases, and open-mic sessions.",
  },
  {
    id: "3",
    title: "Cloud & Full-Stack Workshop",
    category: "Workshop",
    date: "2026-12-28",
    time: "11:00 AM",
    venue: "Lab Block B - Room 302",
    organizer: "Coding Club",
    seats: 60,
    description:
      "Hands-on bootcamp covering modern React deployment, REST APIs, and cloud hosting.",
  },
];

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("campus_events");
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [registrations, setRegistrations] = useState(() => {
    const saved = localStorage.getItem("campus_registrations");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("campus_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("campus_registrations", JSON.stringify(registrations));
  }, [registrations]);

  const addEvent = (newEvent) => {
    setEvents((prev) => [{ ...newEvent, id: Date.now().toString() }, ...prev]);
  };

  const updateEvent = (updatedEvent) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === updatedEvent.id ? updatedEvent : ev))
    );
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setRegistrations((prev) => prev.filter((reg) => reg.eventId !== id));
  };

  const registerForEvent = (registrationData) => {
    const alreadyRegistered = registrations.some(
      (r) =>
        r.eventId === registrationData.eventId &&
        r.studentEmail.toLowerCase() ===
          registrationData.studentEmail.toLowerCase()
    );
    if (alreadyRegistered) {
      return { success: false, message: "You have already registered for this event." };
    }

    const newReg = {
      ...registrationData,
      regId: "REG-" + Math.floor(100000 + Math.random() * 900000),
      registeredAt: new Date().toLocaleDateString(),
      status: "Confirmed",
    };
    setRegistrations((prev) => [newReg, ...prev]);
    return { success: true, message: "Registration successful!" };
  };

  const cancelRegistration = (regId) => {
    setRegistrations((prev) => prev.filter((r) => r.regId !== regId));
  };

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        addEvent,
        updateEvent,
        deleteEvent,
        registerForEvent,
        cancelRegistration,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () => useContext(EventContext);