import React from 'react';
import useFetchEvents from '../hooks/useFetchEvents';
import EventCard from '../components/EventCard';

export default function EventList() {
  const { events, loading } = useFetchEvents();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Upcoming Events</h2>
      {loading ? <p>Loading events...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {events.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      )}
    </div>
  );
}
