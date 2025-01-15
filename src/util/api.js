async function callApi(route, payload, method) {
  try {
    const response = await fetch(`http://192.168.26.48:8005/api${route}`, { 
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: payload ? JSON.stringify(payload) : null,
    });
    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error('Something went wrong !');
    throw error;
  }
}

export default callApi;
