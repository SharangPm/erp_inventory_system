const axios = require('axios');

const getERPNextClient = () => {
  const { ERPNEXT_URL, ERPNEXT_API_KEY, ERPNEXT_API_SECRET } = process.env;

  if (!ERPNEXT_URL || !ERPNEXT_API_KEY || !ERPNEXT_API_SECRET) {
    const error = new Error('ERPNext is not configured. Set ERPNEXT_URL, ERPNEXT_API_KEY, and ERPNEXT_API_SECRET.');
    error.statusCode = 503;
    throw error;
  }

  return axios.create({
    baseURL: ERPNEXT_URL.replace(/\/$/, ''),
    headers: { Authorization: `token ${ERPNEXT_API_KEY}:${ERPNEXT_API_SECRET}` },
    timeout: 15000,
  });
};

module.exports = { getERPNextClient };
