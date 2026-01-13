const MESSAGE = {
  SUCCESS: "The operation completed successfully.",
  CREATED: "The record was created successfully.",
  UPDATED: "The record was updated successfully.",
  DELETED: "The record was deleted successfully.",
  NOT_FOUND: "The requested record could not be found.",
  INVALID_ID:
    "The provided ID is invalid or does not correspond to any record.",
  DUPLICATE: "A duplicate record exists. The operation could not be completed.",
  REQUIRED_FIELD: "All required fields must be provided.",
  EMPTY_UPDATE:
    "At least one valid field must be provided to perform the update.",
  ID_MUST_BE_NUMBER: "The provided ID must be a numeric value.",
  SERVER_ERROR: "An unexpected server error occurred. Please try again later.",
  UNAUTHORIZED:
    "Unauthorized: You must provide a valid token to access this resource",
};

export default MESSAGE;
