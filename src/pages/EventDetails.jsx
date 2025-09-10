import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function EventDetails() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`/api/event-${eventId}.json`)
      .then((res) => res.json())
      .then((data) => setEvent(data));
  }, [eventId]);

  if (!event) return <p className="p-6">Loading event details...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">{event.name}</h2>
      <p>Date: {event.date}</p>
      <p>Location: {event.location}</p>
      <p>{event.description}</p>
      <Link to={`/events/${event.id}/register`} className="text-blue-500 hover:underline mt-4 inline-block">
        Register
      </Link>
    </div>
  );
}
