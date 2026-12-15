import { useState } from 'react';

export default function Search() {
  let [form, setFomr] = useState({ query: '', description: '' });

  let [query, setQuery] = useState('');
  let [description, setDescription] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`You searched for ${query}, ${description}`);
  };

  const handleChangeQuery = (event) => {
    console.log('Digitou uma letra');
    const value = event.target.value;
    setQuery(value);
  };

  const handleChangeDescription = (event) => {
    console.log('Digitou uma letra');
    const value = event.target.value;
    setDescription(value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label for="query">Consulta</label>
      <input
        type="text"
        name="query"
        value={form.query}
        onChange={handleChangeQuery}
      />
      <br />
      <label for="description">Descrição</label>
      <input
        type="text"
        name="description"
        value={form.description}
        onChange={handleChangeDescription}
      />
      <br />
      <button type="submit">Search</button>
    </form>
  );
}
