/**
 * Interface for the database configuration object.
 * This ensures type safety for the configuration properties.
 */
interface IDatabaseConfig {
  host: string;
  user: string;
  password?: string;
  database: string;
  port: number;
}

/**
 * MySQL Database Configuration
 *
 * This object holds the connection details for your MySQL database.
 * It's recommended to use environment variables for sensitive data
 * like passwords in a production environment.
 *
 * Example using environment variables:
 * const dbConfig: IDatabaseConfig = {
 * host: process.env.DB_HOST || 'localhost',
 * user: process.env.DB_USER || 'root',
 * password: process.env.DB_PASSWORD,
 * database: process.env.DB_NAME || 'mydatabase',
 * port: parseInt(process.env.DB_PORT || '3306', 10),
 * };
 */
const dbConfig: IDatabaseConfig = {
  host: 'localhost',
  user: 'root',
  password: 'your_password_here', 
  database: 'your_database_name_here', 
  port: 3306,
};

export default dbConfig;