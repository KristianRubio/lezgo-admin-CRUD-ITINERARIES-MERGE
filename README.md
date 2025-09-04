# Lezgo API

A modern TypeScript-based REST API built with Hono.js, Prisma ORM, and Better Auth for authentication. This API serves as the backend for the Lezgo application.

## Features

- 🚀 **Fast & Lightweight**: Built with Hono.js and Bun runtime
- 🔐 **Authentication**: Secure authentication with Better Auth
- 📊 **Database**: MySQL database with Prisma ORM
- 🎯 **Type Safety**: Full TypeScript support
- 🧪 **Testing**: Unit and integration tests with Bun test
- 📝 **Code Quality**: ESLint and Prettier for code formatting
- 🔄 **Hot Reload**: Development server with hot reload

## Tech Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Framework**: [Hono.js](https://hono.dev/)
- **Database**: MySQL with [Prisma ORM](https://www.prisma.io/)
- **Authentication**: [Better Auth](https://better-auth.com/)
- **Language**: TypeScript
- **Package Manager**: Bun

## Prerequisites

Before you begin, ensure you have the following installed:

- [Bun](https://bun.sh/) (latest version)
- [MySQL](https://www.mysql.com/) (8.0 or higher)
- [Git](https://git-scm.com/)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://git.fligno.com/samantha.siao/lezgo-api.git
cd lezgo-api
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Environment Configuration

Copy the example environment file and configure your environment variables:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Database Configuration
DATABASE_URL="mysql://username:password@localhost:3306/lezgo"

# Better Auth Configuration
BETTER_AUTH_SECRET=your_secret_key_here_minimum_32_characters
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_TELEMETRY=0

# Application Configuration
APP_ENV=development
APP_URL=http://localhost:3000
PORT=3000
```

**Important**: 
- Replace `username` and `password` in `DATABASE_URL` with your MySQL credentials
- Generate a secure `BETTER_AUTH_SECRET` (minimum 32 characters)
- Update `APP_URL` and `BETTER_AUTH_URL` if deploying to production

### 4. Database Setup

Create a MySQL database named `lezgo` (or the name specified in your `DATABASE_URL`):

```bash
mysql -u root -p
CREATE DATABASE lezgo;
EXIT;
```

Generate Prisma client and run migrations:

```bash
# Generate Prisma client
bunx prisma generate

# Run database migrations
bunx prisma migrate dev
```

### 5. Start the Development Server

```bash
bun dev
```

The API will be available at `http://localhost:3000`

## Available Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start development server with hot reload |
| `bun build` | Build the application for production |
| `bun start` | Start production server |
| `bun test` | Run all tests |
| `bun test:watch` | Run tests in watch mode |
| `bun test:unit` | Run unit tests only |
| `bun test:integration` | Run integration tests only |
| `bun test:cov` | Run tests with coverage report |
| `bun lint` | Lint code with ESLint |
| `bun lint:fix` | Fix linting issues automatically |
| `bun typecheck` | Run TypeScript type checking |

## Database Management

### Prisma Commands

```bash
# View data in Prisma Studio
bunx prisma studio

# Reset database (development only)
bunx prisma migrate reset

# Deploy migrations to production
bunx prisma migrate deploy

# Generate Prisma client after schema changes
bunx prisma generate
```

## API Endpoints

The API base URL is `/api`. Example endpoints:

- `GET /` - Welcome message
- `GET /api/users` - Get users (protected)
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

For detailed API documentation, refer to the route files in `src/api/routes/`.

## Project Structure

```
lezgo-api/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Database migrations
├── src/
│   ├── api/
│   │   ├── controllers/       # Route controllers
│   │   └── routes/           # API routes
│   ├── config/               # Configuration files
│   ├── core/
│   │   ├── middleware/       # Custom middleware
│   │   ├── services/         # Business logic services
│   │   ├── utils/           # Utility functions
│   │   └── validators/      # Input validation schemas
│   ├── lib/                 # External library configurations
│   └── index.ts             # Application entry point
├── .env                     # Environment variables (not in repo)
├── .env.example            # Environment variables template
├── package.json            # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `DATABASE_URL` | MySQL connection string | Yes | - |
| `BETTER_AUTH_SECRET` | Secret key for authentication | Yes | - |
| `BETTER_AUTH_URL` | Base URL for auth callbacks | Yes | `http://localhost:3000` |
| `BETTER_AUTH_TELEMETRY` | Enable/disable telemetry | No | `0` |
| `APP_ENV` | Application environment | No | `development` |
| `APP_URL` | Application base URL | No | `http://localhost:3000` |
| `PORT` | Server port | No | `3000` |

## Deployment

### Building for Production

```bash
# Build the application
bun build

# Start production server
NODE_ENV=production bun start
```

### Database Migration in Production

```bash
# Deploy migrations to production database
bunx prisma migrate deploy
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write tests for new features
- Run `bun lint` before committing
- Use conventional commit messages

## Troubleshooting

### Common Issues

**Database Connection Error**
- Verify MySQL is running
- Check `DATABASE_URL` in `.env`
- Ensure database exists

**Port Already in Use**
- Change `PORT` in `.env` to an available port
- Kill process using the port: `lsof -ti:3000 | xargs kill`

**Prisma Client Issues**
- Regenerate client: `bunx prisma generate`
- Check schema syntax in `prisma/schema.prisma`

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Authors

**Fligno Software Philippines**
- Email: [contact@fligno.com](mailto:contact@fligno.com)
- Website: [https://fligno.com](https://fligno.com)

## Support

For support and questions:
- Create an issue in the project repository
- Contact the development team at Fligno Software Philippines
