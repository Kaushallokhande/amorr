async function callApi(route, payload, method) {
  try {
<<<<<<< HEAD
    //  const response = await fetch(`http://192.168.117.48:8005/api${route}`, {
    // this is default local host for android, try with this
    const response = await fetch(`https://backend.amorr.in/api${route}`, {
=======
    const response = await fetch(`http://10.0.2.2:8005/api${route}`, {
      // this is default local host for android, try with this
      //const response = await fetch(`https://backend.amorr.in/api${route}`, {
>>>>>>> 6da010b683d020be70077e7885471c07efd77f1d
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
