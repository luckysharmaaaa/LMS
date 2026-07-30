/**
 * Success Response Utility
 * Standardized success response formatting
 * @module utils/successResponse
 */

class SuccessResponse {
  constructor(data, message = 'Success', statusCode = 200) {
    this.success = true;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }

  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data
    });
  }
}

module.exports = SuccessResponse;