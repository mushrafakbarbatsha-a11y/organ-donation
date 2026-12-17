const AppError = require("../utils/AppError");

function authorizeRoles(...allowedRoles) {
  return (request, _response, next) => {
    if (!request.user || !allowedRoles.includes(request.user.role_name)) {
      return next(new AppError("You do not have permission for this action", 403));
    }

    return next();
  };
}

module.exports = authorizeRoles;
