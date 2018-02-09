export function authHeader() {
    // return authorization header with jwt token
  let token = JSON.parse(localStorage.getItem('token'));

  if (token && token.id) {
        // return { 'Authorization': 'Bearer ' + user.token };
    return { 'Authorization': token.id };
  } else {
    return {};
  }
}
