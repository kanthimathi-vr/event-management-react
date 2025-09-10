import React, { Component } from 'react';
import { useParams, Navigate } from 'react-router-dom';

class RegisterForm extends Component {
  constructor(props) {
    super(props);
    this.state = { name: '', contact: '', submitted: false };
  }

  handleChange = e => this.setState({ [e.target.name]: e.target.value });
  handleSubmit = e => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    const { name, contact, submitted } = this.state;
    return submitted ? (
      <p className="p-6">Thanks for registering, {name}! Contact: {contact}</p>
    ) : (
      <form onSubmit={this.handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Register for Event</h2>
        <input name="name" placeholder="Name" value={name} onChange={this.handleChange} className="border p-2 w-full mb-4" />
        <input name="contact" placeholder="Contact" value={contact} onChange={this.handleChange} className="border p-2 w-full mb-4" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    );
  }
}

export default function Register() {
  const { eventId } = useParams();
  return <RegisterForm eventId={eventId} />;
}
