module.exports = (message, code, data) => {
  const error = new Error(`${message}`);
  error.statusCode = code;
  error.data = data;
  throw error;
};
