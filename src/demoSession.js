import Cookies from 'js-cookie';

export const createDemoSession = async () => {
  const response = await fetch('/api/demo-session', {method: 'POST'});
  const data = await response.json();

  if (!response.ok || !data.jwt_token) {
    throw new Error('The demo data service is unavailable.');
  }

  Cookies.set('jwt_token', data.jwt_token, {
    expires: 1,
    path: '/',
    sameSite: 'Lax',
  });
};
