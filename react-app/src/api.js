const fetchFileContent = async (permalink) => {
    try {
      // Hit the backend endpoint with the permalink value
      const response = await axios.get(`http://127.0.0.1:8000/git/getfile/${permalink}`);
      return 
    } catch (err) {
      return {error: 'Error Fetching Data'}
    }
  };