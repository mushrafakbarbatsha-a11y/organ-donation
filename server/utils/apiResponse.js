function sendSuccess(response, data, message = "Request completed", status = 200) {
  return response.status(status).json({
    success: true,
    message,
    data,
  });
}

module.exports = {
  sendSuccess,
};
