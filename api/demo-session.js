module.exports = async (request, response) => {
  response.setHeader('Cache-Control', 'no-store, max-age=0');

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({error: 'Method not allowed'});
  }

  const {DEMO_USERNAME, DEMO_PASSWORD} = process.env;
  if (!DEMO_USERNAME || !DEMO_PASSWORD) {
    return response.status(503).json({error: 'Demo session is not configured.'});
  }

  try {
    const loginResponse = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        username: DEMO_USERNAME,
        password: DEMO_PASSWORD,
      }),
    });
    const data = await loginResponse.json();

    if (!loginResponse.ok || !data.jwt_token) {
      return response.status(502).json({error: 'Demo data service is unavailable.'});
    }

    return response.status(200).json({jwt_token: data.jwt_token});
  } catch {
    return response.status(502).json({error: 'Demo data service is unavailable.'});
  }
};
