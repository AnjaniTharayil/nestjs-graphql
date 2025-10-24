# NestJS Learning Project

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue.svg)](https://github.com/AnjaniTharayil/nestjs-graphql)
[![Current Branch](https://img.shields.io/badge/Current%20Branch-rest--api--crud-green.svg)](https://github.com/AnjaniTharayil/nestjs-graphql/tree/rest-api-crud)

This project is structured with different branches, each focusing on a specific aspect of NestJS development. Follow the branches in order to progressively learn and implement various NestJS features.

## Branch Structure

### 1. REST API CRUD (`rest-api-crud`)
[View Branch Code](https://github.com/AnjaniTharayil/nestjs-graphql/tree/rest-api-crud)

Current branch implementing basic CRUD operations using:
- Controllers with decorators
- Services with dependency injection
- Basic in-memory data storage
- Request/Response handling
- Parameter decorators (@Body, @Param)

### 2. Database Integration (`feature/orm-integration`)
Next branch will implement:
- TypeORM integration
- Database configuration
- Entity definitions
- Repository pattern
- Database migrations
- Relations between entities
- Complex queries

### 3. GraphQL Implementation (`feature/graphql`)
Future branch will cover:
- GraphQL setup in NestJS
- Schema definition
- Resolvers
- Queries and Mutations
- GraphQL types and validation
- Subscriptions for real-time data
- DataLoader for optimization

### 4. Authentication & Authorization (`feature/auth`)
Will implement:
- JWT authentication
- Passport integration
- Guards and protection
- Role-based access control
- User authentication flow

### 5. Testing (`feature/testing`)
Will cover:
- Unit testing
- E2E testing
- Test coverage
- Mocking services
- Testing utilities

## Current Branch: REST API CRUD

### Features Implemented
- Basic CRUD operations for user management
- In-memory data storage
- RESTful endpoints
- Request validation
- Error handling

### API Endpoints

#### Get All Users
```http
GET /user
```

#### Get User by ID
```http
GET /user/{id}
```

#### Add New User
```http
POST /user/add
Body: { "name": "string" }
```

#### Delete User
```http
GET /user/delete/{id}
```

### Project Structure
```
src/
├── main.ts           # Application entry point
├── app.module.ts     # Root module of the application
├── app.controller.ts # Controller handling HTTP requests
└── app.service.ts    # Service containing business logic
```

### Getting Started

1. Clone the repository
```bash
git clone https://github.com/AnjaniTharayil/nestjs-graphql.git
```

2. Switch to this branch
```bash
git checkout rest-api-crud
```

3. Install dependencies
```bash
npm install
```

4. Run the application
```bash
npm run start:dev
```

### Next Steps
1. Check out the code and understand the basic CRUD implementation
2. Try creating different endpoints and handlers
3. Experiment with different types of requests and responses
4. Once comfortable, move to the next branch for database integration

## Upcoming Features (In Next Branches)

### ORM Integration Branch
- Database connection setup
- Entity creation and management
- Migration handling
- Complex queries and relationships

### GraphQL Branch
- Schema definition
- Resolver implementation
- Query and Mutation handling
- Subscription setup

## Contributing
Feel free to create issues or pull requests if you find any bugs or have suggestions for improvements.

## License
This project is licensed under the MIT License - see the LICENSE file for details.