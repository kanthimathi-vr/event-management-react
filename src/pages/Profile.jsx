import React, { Component } from 'react';
import { useUser } from '../context/UserContext';

class ProfileForm extends Component {
  constructor(props) {
    super(props);
    this.state = { name: props.user?.name || '' };
  }

  handleChange = e => this.setState({ name: e.target.value });
  handleSubmit = e => {
    e.preventDefault();
    this.props.updateUser(this.state.name);
  };

  render() {
    const { name } = this.state;
    return (
      <form onSubmit={this.handleSubmit} className="max-w-md mx-auto mt-8 p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <input name="name" value={name} onChange={this.handleChange} className="border p-2 w-full mb-4" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    );
  }
}

export default function Profile() {
  const { user, setUser } = useUser();
  if (!user) return <p className="p-6">You must log in first.</p>;

  return <ProfileForm user={user} updateUser={(name) => setUser({ name })} />;
}
