import { useState } from 'react';


export default function Form() {
  const [to, setTo] = useState('Carmen');
  const [message, setMessage] = useState('Hello');
  const [count, setCount] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();
    alert(`You said ${message} to ${to}. This is message #${count}`);
  }

  function countMessage() {
    setCount(count +1);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        To:{' '}
        <select
          value={to}
          onChange={e => setTo(e.target.value)}>
          <option value="Carmen">Carmen</option>
          <option value="Lily">Lily</option>
          <option value="Jessie">Jessie</option>
        </select>
      </label>
      <textarea
        placeholder="Message"
        value={message}
        onChange={e => setMessage(e.target.value)}
      />
      <button type="submit" onClick={countMessage}>Send</button>
    </form>
  );
}