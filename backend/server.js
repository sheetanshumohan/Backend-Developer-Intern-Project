require('dotenv').config(); 
const app = require('../backend/src/api/app');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server is running! Port: ${PORT} API Docs: http://localhost:${PORT}/api-docs 
Environment: ${process.env.NODE_ENV || 'development'}
  `);
});

process.on('unhandledRejection', (err) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});