interface Env {
  APP_ENV: string;
  APP_URL: string;
  PORT: number;
  /*EMAIL_HOST: string;
  EMAIL_PORT: number;
  EMAIL_USER: string;
  EMAIL_PASS: string;
  EMAIL_FROM: string;*/
}

const env: Env = {
  APP_ENV: process.env.APP_ENV || '',
  APP_URL: process.env.APP_URL || '',
  PORT: parseInt(process.env.PORT || '3000', 10),
  /*EMAIL_HOST: process.env.EMAIL_HOST || '',
  EMAIL_PORT: parseInt(process.env.EMAIL_PORT || '587', 10),
  EMAIL_USER: process.env.EMAIL_USER || '',
  EMAIL_PASS: process.env.EMAIL_PASS || '',
  EMAIL_FROM: process.env.EMAIL_FROM || ''*/
};

// Add basic validation for email environment variables (optional but recommended)
/*if (!env.EMAIL_HOST || !env.EMAIL_USER || !env.EMAIL_PASS || !env.EMAIL_FROM) {
  console.warn('Warning: Email environment variables (EMAIL_HOST, EMAIL_USER, EMAIL_PASS, EMAIL_FROM) are not fully set. Email sending might not work.');
}*/

export default env;