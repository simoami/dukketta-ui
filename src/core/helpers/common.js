
function isLocal() {
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    return true;
  }
  // todo add check for local.*
  return false;
}

export default {
  isLocal
};
