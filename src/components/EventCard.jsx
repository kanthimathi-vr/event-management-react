import React from 'react';
import { Link } from 'react-router-dom';

export default function EventCard({ event }) {
  const { id, name = 'Untitled', date = 'TBD', location = 'TBD' } = event;

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg">
      <h3 className="text-lg font-bold"><Link to={`/events/${id}`}>{name}</Link></h3>
      <p>{date}</p>
      <p>{location}</p>
    </div>
  );
}
