export const successResponse = <T>(data: T, message = 'Success') => ({
  success: true,
  message,
  data,
});

export const errorResponse = (message: string, data: unknown = null) => ({
  success: false,
  message,
  data,
});
