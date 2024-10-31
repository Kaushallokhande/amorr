async function callApi(route, payload, method) {
    try {
        // const response = await fetch(`http://192.168.129.48/api${route}`, {
        const response = await fetch(`http://192.168.251.30:8005/api${route}`, {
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
        console.error('Error making API request:', error);
        throw error;
    }
}

export default callApi;
