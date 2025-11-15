// Validation Error Message Utility
export const getMessageFromValidationError = (error: any) =>
  error.details[0].message.replace(/"/g, '');
