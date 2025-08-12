# API Reference

This document provides detailed information about the API endpoints available in the Premier League App.

## Authentication

All API requests require a valid JWT token for authentication. Include the token in the `Authorization` header as `Bearer <token>`.

## Endpoints

### Users

- **GET /api/v1/users/:id**
  - Description: Retrieve user profile information.
  - Parameters: `id` (integer) - User ID.
  - Responses:
    - `200`: Returns user data.
    - `401`: Unauthorized.
    - `404`: User not found.

- **POST /api/v1/users**
  - Description: Create a new user.
  - Request Body:
    - `username` (string)
    - `password` (string)
    - `email` (string)
  - Responses:
    - `201`: User created.
    - `400`: Invalid input.
    - `409`: User already exists.

- **PUT /api/v1/users/:id**
  - Description: Update user profile.
  - Parameters: `id` (integer) - User ID.
  - Request Body: User data.
  - Responses:
    - `200`: User updated.
    - `400`: Invalid input.
    - `401`: Unauthorized.
    - `404`: User not found.

- **DELETE /api/v1/users/:id**
  - Description: Delete user account.
  - Parameters: `id` (integer) - User ID.
  - Responses:
    - `204`: No content.
    - `401`: Unauthorized.
    - `404`: User not found.

### Teams

- **GET /api/v1/teams**
  - Description: List all teams.
  - Responses:
    - `200`: Returns a list of teams.

- **GET /api/v1/teams/:id**
  - Description: Retrieve team details.
  - Parameters: `id` (integer) - Team ID.
  - Responses:
    - `200`: Returns team details.
    - `404`: Team not found.

### Players

- **GET /api/v1/players**
  - Description: List all players.
  - Responses:
    - `200`: Returns a list of players.

- **GET /api/v1/players/:id**
  - Description: Retrieve player details.
  - Parameters: `id` (integer) - Player ID.
  - Responses:
    - `200`: Returns player details.
    - `404`: Player not found.

### Matches

- **GET /api/v1/matches**
  - Description: List all matches.
  - Responses:
    - `200`: Returns a list of matches.

- **GET /api/v1/matches/:id**
  - Description: Retrieve match details.
  - Parameters: `id` (integer) - Match ID.
  - Responses:
    - `200`: Returns match details.
    - `404`: Match not found.

### News

- **GET /api/v1/news**
  - Description: List all news articles.
  - Responses:
    - `200`: Returns a list of news articles.

- **GET /api/v1/news/:id**
  - Description: Retrieve news article details.
  - Parameters: `id` (integer) - News ID.
  - Responses:
    - `200`: Returns news article details.
    - `404`: News article not found.

### Comments

- **POST /api/v1/comments**
  - Description: Post a comment on a news article.
  - Request Body:
    - `user_id` (integer)
    - `news_id` (integer)
    - `content` (string)
  - Responses:
    - `201`: Comment created.
    - `400`: Invalid input.
    - `401`: Unauthorized.

- **GET /api/v1/comments/:news_id**
  - Description: List comments for a news article.
  - Parameters: `news_id` (integer) - News ID.
  - Responses:
    - `200`: Returns a list of comments.

## Error Codes

- `200`: OK
- `201`: Created
- `204`: No Content
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `409`: Conflict

## Logging and Monitoring

All requests and responses are logged with timestamps for monitoring and debugging purposes. Ensure logs do not contain sensitive information.