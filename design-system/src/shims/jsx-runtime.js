const R = window.React;
const jsx = (type, props, key) => R.createElement(type, key === undefined ? props : { ...props, key });
module.exports = { jsx, jsxs: (type, props, key) => {
  const { children, ...rest } = props;
  if (key !== undefined) rest.key = key;
  return R.createElement(type, rest, ...children);
}, Fragment: R.Fragment };
