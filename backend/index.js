import dotenv from 'dotenv';
dotenv.config();

// Use dynamic imports to ensure environment variables are loaded before app modules
const { default: app } = await import('./src/app.js');
const { default: logger } = await import('./src/utils/logger.js');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`✅ Server running on port ${PORT}`);
  logger.info(`Example: http://localhost:${PORT}`);
});
