
function isLocal() {
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    return true;
  }
  // todo add check for local.*
  return false;
}

function copy(obj, include=[], exclude=[]) {

  return Object.keys(obj).reduce((target, k) => {

    if (exclude.length) {
      if (exclude.indexOf(k) < 0) target[k] = obj[k];
    } else if (include.indexOf(k) > -1) target[k] = obj[k];
    return target;
  }, {});
}

function classnames(...args) {

  if (args && typeof args[0] === 'object') {
    const classes = args[0];
    return Object.keys(classes).filter(c => classes[c]).join(' ');
  }
  return args.join(' ');
}

export {
  isLocal,
  copy,
  classnames
};
