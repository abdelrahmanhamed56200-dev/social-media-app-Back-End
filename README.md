# Social Media App — Backend API

A modular social media backend built with **Node.js, Express 5, TypeScript, and MongoDB**. The application provides authentication, user management, social interactions, posts, comments, and additional social features.

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Language:** TypeScript
- **Backend Framework:** Express 5
- **Database:** MongoDB with Mongoose
- **Validation:** Zod
- **Authentication:** JWT, bcrypt, Google OAuth
- **Caching:** Redis with ioredis
- **Dependency Injection:** tsyringe
- **API Documentation:** Swagger / OpenAPI
- **Real-time Foundation:** Socket.IO
- **GraphQL:** graphql and graphql-http
- **File Storage:** AWS S3 SDK and presigned URLs
- **Email Services:** Nodemailer and Mailjet
- **File Uploads:** Multer

## Features

### Authentication & Security
- User registration and login
- Access and refresh token management
- Refresh token rotation and session management
- Email verification using OTP
- Password reset
- Google sign-in
- Two-step verification
- Rate limiting on selected authentication endpoints
- Protected routes and authorization checks

### User Management & Social Features
- Retrieve and update user profiles
- Account privacy settings
- Search users and get suggestions
- Follow and unfollow users
- Follow requests for private accounts
- Accept and reject follow requests
- Friend requests
- User blocking
- Group creation and listing
- Retrieve friends
- Retrieve private and group message history

### Posts & Comments
- Create, retrieve, update, and delete posts
- Retrieve authenticated user's posts
- Create comments on posts
- Retrieve comments by post
- Retrieve individual comments
- Update comments with ownership validation
- Delete comments by their owner or the associated post owner

### API Documentation
- Interactive Swagger UI documentation
- OpenAPI JSON specification
- Documented request parameters, request bodies, responses, and authentication requirements

## Project Architecture

The project follows a modular, feature-based architecture with separation of concerns using controllers, services, repositories, models, and DTOs.

```text
src/
├── app/
│   ├── auth/
│   ├── user/
│   ├── follow/
│   ├── post/
│   └── comment/
├── graphql/
├── lib/
│   ├── auth/
│   ├── cache/
│   ├── cloud/
│   ├── config/
│   ├── db/
│   ├── di/
│   ├── email/
│   ├── enum/
│   ├── error/
│   ├── media/
│   ├── socket-io/
│   ├── utils/
│   └── validation/
├── pkg/
├── app.ts
├── route.ts
└── server.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB
- Redis
- AWS S3 account and credentials
- An email provider account (Nodemailer SMTP or Mailjet)

### 1. Clone the repository

```bash
git clone https://github.com/abdelrahmanhamed56200-dev/social-media-app-Back-End.git

cd social-media-app-Back-End
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
# Application
PORT=3000

# MongoDB
MONGODB_URL=mongodb://127.0.0.1:27017/social-media-app

# JWT
JWT_SECRET=replace_with_a_long_random_access_secret
JWT_REFRESH_SECRET=replace_with_a_long_random_refresh_secret

# Google Sign-In
GOOGLE_WEB_OAUTH_CLIENT_ID=

# Redis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=

# AWS S3
S3_REGION=your_aws_region
S3_BUCKET_NAME=your_bucket_name
S3_ACCESS_KEY=your_access_key
S3_SECRET_KEY=your_secret_key

# Email Provider
MAIL_PROVIDER=nodemailer

# Nodemailer
MAIL_USER=your_smtp_username
MAIL_PASS=your_smtp_password
MAIL_HOST=your_smtp_host
MAIL_PORT=465
MAIL_FROM_EMAIL=your_verified_sender_email

# Mailjet (use these instead when MAIL_PROVIDER=mailjet)
# MAIL_PROVIDER=mailjet
# MAILJET_API_KEY=your_mailjet_api_key
# MAILJET_SECRET_KEY=your_mailjet_secret_key
# MAILJET_FROM_EMAIL=your_verified_sender_email
# MAILJET_FROM_NAME=Your App Name
```

**Important:**
- Use strong, unique JWT secrets with at least 32 characters.
- Configure the environment variables required by the selected email provider.
- Do not enable both email provider configurations simultaneously.
- Never commit your real `.env` file or credentials.

### 4. Run the application

Development mode:

```bash
npm run dev
```

Type-check:

```bash
npm run typecheck
```

Build:

```bash
npm run build
```

Start the compiled application:

```bash
npm start
```

## API Reference

All REST API routes are mounted under `/api`.

### Swagger / OpenAPI

Interactive API documentation:

```text
http://localhost:3000/api/docs
```

OpenAPI JSON specification:

```text
http://localhost:3000/api/docs.json
```

The Swagger documentation covers:

- Authentication
- User management
- Follow relationships
- Posts
- Comments

Protected REST endpoints use the application's authentication cookies.

### Authentication — `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| POST | `/refresh` | Refresh authentication tokens |
| POST | `/logout` | Log out |
| PATCH | `/verify-account` | Verify an account |
| POST | `/send-otp` | Request an OTP |
| PATCH | `/reset-password` | Reset password |
| POST | `/verify-to-login` | Verify OTP for login |
| POST | `/login-with-google` | Google sign-in |
| POST | `/enable-2-step-otp` | Request two-step verification OTP |
| PATCH | `/enable-2-step-verification` | Enable two-step verification |

### Users — `/api/user`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/profile` | Get current user profile |
| PATCH | `/profile` | Update user profile |
| PATCH | `/privacy` | Update account privacy |
| GET | `/search` | Search users |
| GET | `/suggestions` | Get user suggestions |
| POST | `/upload-profile-pic` | Upload profile picture |
| POST | `/get-presigned-url` | Generate S3 presigned URL |
| DELETE | `/delete-profile-pic` | Delete profile picture |
| POST | `/create-friend-request` | Send friend request |
| POST | `/accept-friend-request/:requestId` | Accept friend request |
| POST | `/reject-friend-request/:requestId` | Reject friend request |
| POST | `/block-user` | Block a user |
| POST | `/group` | Create a group |
| GET | `/groups` | List groups |
| GET | `/friends` | List friends |
| GET | `/messages/private/:friendId` | Retrieve private messages |
| GET | `/messages/group/:groupId` | Retrieve group messages |

### Follows — `/api/follow`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/:userId` | Follow a user or send follow request |
| DELETE | `/:userId` | Unfollow a user |
| GET | `/:userId/followers` | Get followers |
| GET | `/:userId/following` | Get following |
| GET | `/requests` | Get incoming follow requests |
| PATCH | `/requests/:requestId/accept` | Accept follow request |
| PATCH | `/requests/:requestId/reject` | Reject follow request |

### Posts — `/api/post`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a post |
| GET | `/` | Get authenticated user's posts |
| GET | `/:id` | Get a post by ID |
| PATCH | `/:id` | Update a post |
| DELETE | `/:id` | Delete a post |

### Comments — `/api/comment`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/post/:postId` | Create a comment |
| GET | `/post/:postId` | Get comments for a post |
| GET | `/:id` | Get a comment by ID |
| PATCH | `/:id` | Update a comment |
| DELETE | `/:id` | Delete a comment |

### GraphQL

The GraphQL endpoint is mounted at:

```text
/api/graphql
```

Refer to the GraphQL source for the available queries and mutations.

## Implementation Notes

Some integrations have foundational implementations but require additional work before being considered production-ready:

- **GraphQL:** The endpoint and schema are present, but some operations remain placeholders.
- **Socket.IO:** Connection setup and authentication are implemented; a complete real-time messaging and notification workflow requires further development.
- **AWS S3:** S3 operations and presigned URL support are present. The file retrieval implementation and upload pipeline require further review.
- **Messaging:** Message-related models, repositories, and retrieval endpoints are present. This does not imply a complete real-time messaging system.

## Security Notes

- Store secrets and credentials in environment variables.
- Use strong and unique JWT secrets.
- Never commit `.env` files.
- Apply authentication and authorization to protected endpoints.
- Validate incoming data before processing.
- Use rate limiting on sensitive endpoints.
- This project has not been represented as security-audited or production-certified.

## Author

**Abdelrahman Hamed**

-   GitHub:
    [abdelrahmanhamed56200-dev](https://github.com/abdelrahmanhamed56200-dev)
-   Repository:
    [social-media-app-Back-End](https://github.com/abdelrahmanhamed56200-dev/social-media-app-Back-End)
- LinkedIn:
    [Abdelrahman Hamed](https://www.linkedin.com/in/abdelrahman-hamed-mohamed-ali)
