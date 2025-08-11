import React, { useState } from 'react';
import axios from 'axios';

export default function FetchGitFile() {
  const [fileURL, setFileURL] = useState('');
  const [fileContent, setFileContent] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFileURL(e.target.value);
  };

  // Call backend endpoint to fetch file content
  const handleURLSubmit = async (permalink) => {
    if (!permalink) {
      setError('Please enter a GitHub permalink');
      return;
    }
    try {
      setError('');
      const res = await axios.get(
        `http://127.0.0.1:8000/git/getfile/${fileURL}`
      );
      setFileContent(res.data); // Backend returns raw text
    } catch (err) {
      setError('Error fetching file: ' + err.message);
      setFileContent(null);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={fileURL}
        onChange={handleChange}
        placeholder="Enter GitHub file permalink"
        style={{ minWidth: '80%'}}
      />

      <button onClick={() => handleURLSubmit(fileURL)}>Fetch File Content</button>
      <pre>{fileURL}</pre>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h1>File Content</h1>
      <pre style={{textAlign: 'left', border: '2px solid white'}}>
        {fileContent ? fileContent : 'No content to display'}
      </pre>
    </div>
  );
}
