async function callApi(route, payload, method) {
  try {
    const response = await fetch(`http://192.168.1.36:8005/api${route}`, {
    // const response = await fetch(`https://backend.amorr.in/api${route}`, {
      method: method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: payload ? JSON.stringify(payload) : null
    });

    // if (!response.statusCode === 200) {
    //     throw new Error(`HTTP error! status: ${response.statusCode}`);
    // }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error making API request:', error, "hh");
    throw error;
  }
}

export default callApi;
