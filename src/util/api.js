async function callApi(route, payload, method) {
  try {
<<<<<<< HEAD
    const response = await fetch(`http://192.168.132.48:8005/api${route}`, {
=======
    const response = await fetch(`http://10.0.2.2:8005/api${route}`, { // this is default local host for android, try with this
      // const response = await fetch(`https://backend.amorr.in/api${route}`, {
>>>>>>> 723d74c708f0bf1232e9e55700c8bc46cb5148d0
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: payload ? JSON.stringify(payload) : null,
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `API Error: ${response.status} - ${response.statusText}`,
        errorText,
      );
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error making API request:', error, 'hh');
    throw error;
  }
}

export default callApi;
