# Social Media App --- Backend API

A modular social-media backend built with **Node.js, Express 5,
TypeScript, and MongoDB**. The project includes authentication, user
profiles, follow relationships, posts, comments, and social features
such as friend requests, groups, and message retrieval.

> This README describes the implementation found in the supplied project
> archive. Some integrations are present but are not yet complete; these
> are identified in the **Implementation Notes** section.

## Tech Stack

-   **Runtime:** Node.js (ES modules)
-   **Language:** TypeScript
-   **API:** Express 5
-   **Database:** MongoDB with Mongoose
-   **Validation:** Zod
-   **Authentication:** JWT, bcrypt, Google OAuth client library
-   **Caching:** Redis with ioredis
-   **Dependency Injection:** tsyringe
-   **Real-time foundation:** Socket.IO
-   **GraphQL:** graphql and graphql-http
-   **File storage integration:** AWS S3 SDK and S3 presigned URLs
-   **Email:** Nodemailer or Mailjet
-   **Uploads:** Multer

## Features

### Authentication

-   User registration and login
-   Access-token refresh and logout
-   Email/account verification using OTP
-   Password reset
-   Google sign-in
-   Two-step verification
-   Rate limiting on selected authentication endpoints

### User and Social Features

-   Retrieve and update a user profile
-   Update account privacy
-   Search users and retrieve suggestions
-   Follow and unfollow users
-   Follow requests for private accounts, including accept/reject
    actions
-   Friend requests and blocking
-   Group creation and group listing
-   Retrieve friends and private/group message history

### Posts and Comments

-   Create, list, retrieve, update, and delete posts
-   Create and retrieve comments for a post
-   Retrieve, update, and delete individual comments
-   Ownership checks for post and comment modifications

## Project Structure

``` text
src/
├── app/
│   ├── auth/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── interface/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── service/
│   │   └── utils/
│   ├── user/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── graphql/
│   │   ├── interface/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── service/
│   │   └── socket-io/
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

The feature modules use a controller/service/repository organization,
with DTOs and models where applicable. Shared infrastructure is kept
under `lib` and `pkg`.

## Getting Started

### Prerequisites

-   Node.js and npm
-   MongoDB
-   Redis
-   An AWS S3 bucket and credentials
-   An email provider account: Mailjet or an SMTP provider

### 1. Clone the repository

``` bash
git clone https://github.com/abdelrahmanhamed56200-dev/social-media-app-Back-End.git
cd social-media-app-Back-End
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. The application validates its
environment configuration at startup.

``` env
# Application
PORT=3000

# MongoDB
MONGODB_URL=mongodb://127.0.0.1:27017/social-media-app

# JWT secrets (use long, random values of at least 32 characters)
JWT_SECRET=replace_with_a_long_random_access_secret
JWT_REFRESH_SECRET=replace_with_a_long_random_refresh_secret

# Google sign-in (optional)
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

# Choose exactly one mail provider: nodemailer or mailjet
MAIL_PROVIDER=nodemailer

# Nodemailer configuration (required when MAIL_PROVIDER=nodemailer)
MAIL_USER=your_smtp_username
MAIL_PASS=your_smtp_password
MAIL_HOST=your_smtp_host
MAIL_PORT=465
MAIL_FROM_EMAIL=your_verified_sender_email

# Mailjet configuration (use these instead when MAIL_PROVIDER=mailjet)
# MAIL_PROVIDER=mailjet
# MAILJET_API_KEY=your_mailjet_api_key
# MAILJET_SECRET_KEY=your_mailjet_secret_key
# MAILJET_FROM_EMAIL=your_verified_sender_email
# MAILJET_FROM_NAME=Your App Name
```

**Important configuration details:** - `MONGODB_URL`, both JWT secrets,
and all four S3 settings are required by the current environment
schema. - Each JWT secret must contain at least 32 characters. -
`REDIS_HOST` defaults to `127.0.0.1`; `REDIS_PORT` defaults to `6379`. -
`GOOGLE_WEB_OAUTH_CLIENT_ID` is optional in the current schema. - Set
`MAIL_PROVIDER` to either `nodemailer` or `mailjet`, then provide the
matching provider variables. Do not configure both provider blocks as
active `.env` entries.

Never commit your real `.env` file or credentials.

### 4. Run the application

Development mode:

``` bash
npm run dev
```

Type-check the project:

``` bash
npm run typecheck
```

Build TypeScript:

``` bash
npm run build
```

Start the compiled application:

``` bash
npm start
```

## API Reference

The REST API is mounted under `/api`.

### Authentication --- `/api/auth`

  Method   Endpoint                        Purpose
  -------- ------------------------------- ---------------------------------------
  POST     `/register`                     Register a user
  POST     `/login`                        Log in
  POST     `/refresh`                      Refresh tokens
  POST     `/logout`                       Log out
  PATCH    `/verify-account`               Verify an account
  POST     `/send-otp`                     Request an OTP
  PATCH    `/reset-password`               Reset a password
  POST     `/verify-to-login`              Verify OTP for login
  POST     `/login-with-google`            Sign in with Google
  POST     `/enable-2-step-otp`            Request the two-step verification OTP
  PATCH    `/enable-2-step-verification`   Enable two-step verification

### Users --- `/api/user`

  Method   Endpoint                              Purpose
  -------- ------------------------------------- -----------------------------------
  GET      `/profile`                            Get the current user's profile
  PATCH    `/profile`                            Update the current user's profile
  PATCH    `/privacy`                            Update account privacy
  GET      `/search`                             Search users
  GET      `/suggestions`                        Get user suggestions
  POST     `/upload-profile-pic`                 Upload a profile picture
  POST     `/get-presigned-url`                  Generate an S3 presigned URL
  DELETE   `/delete-profile-pic`                 Delete a profile picture
  POST     `/create-friend-request`              Send a friend request
  POST     `/accept-friend-request/:requestId`   Accept a friend request
  POST     `/reject-friend-request/:requestId`   Reject a friend request
  POST     `/block-user`                         Block a user
  POST     `/group`                              Create a group
  GET      `/groups`                             List groups
  GET      `/friends`                            List friends
  GET      `/messages/private/:friendId`         Retrieve private messages
  GET      `/messages/group/:groupId`            Retrieve group messages

### Follows --- `/api/follow`

  Method   Endpoint                        Purpose
  -------- ------------------------------- ------------------------------------
  POST     `/:userId`                      Follow a user or request to follow
  DELETE   `/:userId`                      Unfollow a user
  GET      `/:userId/followers`            Get a user's followers
  GET      `/:userId/following`            Get users followed by a user
  GET      `/requests`                     Get incoming follow requests
  PATCH    `/requests/:requestId/accept`   Accept a follow request
  PATCH    `/requests/:requestId/reject`   Reject a follow request

### Posts --- `/api/post`

  Method   Endpoint   Purpose
  -------- ---------- ------------------------------------
  POST     `/`        Create a post
  GET      `/`        Get the authenticated user's posts
  GET      `/:id`     Get a post by ID
  PATCH    `/:id`     Update a post
  DELETE   `/:id`     Delete a post

### Comments --- `/api/comment`

  Method   Endpoint          Purpose
  -------- ----------------- ----------------------------
  POST     `/post/:postId`   Create a comment on a post
  GET      `/post/:postId`   Get comments for a post
  GET      `/:id`            Get a comment by ID
  PATCH    `/:id`            Update a comment
  DELETE   `/:id`            Delete a comment

### GraphQL

The GraphQL handler is mounted at:

``` text
/api/graphql
```

The exact query and mutation schema should be checked in the GraphQL
source before relying on individual operations.

## Implementation Notes

The following areas are present in the supplied source archive but
should not be presented as fully completed features yet:

-   **GraphQL:** The GraphQL endpoint and schema are present, but some
    operations (including the inspected post update/delete mutations)
    are placeholders.
-   **Socket.IO:** Socket.IO setup and connection authentication are
    present. A complete real-time chat/notification event workflow was
    not evident in the inspected source.
-   **AWS S3:** S3 client operations and presigned URL support are
    present, but the inspected `getFile` implementation is still a stub.
    The upload middleware/storage configuration also needs a consistency
    review before describing the upload pipeline as production-ready.
-   **Messaging:** Message-related models/repositories and message
    retrieval routes are present; this README does not claim a complete
    real-time messaging system.
-   **API documentation:** Swagger/OpenAPI documentation was not present
    in the supplied archive.

## Security Notes

-   Keep secrets and provider credentials in environment variables.
-   Use strong, unique JWT secrets.
-   Do not commit `.env` files.
-   Authentication and validation middleware are applied to protected
    routes.
-   Selected authentication endpoints use rate limiting.

This project has not been represented here as security-audited or
production-certified.

## Author

**Abdelrahman Hamed**

-   GitHub:
    [abdelrahmanhamed56200-dev](https://github.com/abdelrahmanhamed56200-dev)
-   Repository:
    [social-media-app-Back-End](https://github.com/abdelrahmanhamed56200-dev/social-media-app-Back-End)
- LinkedIn:
    [Abdelrahman Hamed](https://www.linkedin.com/in/abdelrahman-hamed-mohamed-ali)
