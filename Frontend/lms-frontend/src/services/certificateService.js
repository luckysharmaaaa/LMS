import api from "./api";

/**
 * Get user certificates
 */
export const getUserCertificates = (params) => {
  return api.get("/certificates", { params });
};

/**
 * Download certificate
 */
export const downloadCertificate = (certificateId) => {
  return api.get(`/certificates/${certificateId}/download`, {
    responseType: "blob",
  });
};

/**
 * Verify certificate
 */
export const verifyCertificate = (certificateNumber) => {
  return api.get(`/certificates/verify/${certificateNumber}`);
};