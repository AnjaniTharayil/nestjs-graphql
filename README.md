<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

A NestJS CRUD API application demonstrating basic user management operations. This project showcases the fundamental concepts of NestJS including modules, controllers, services, and dependency injection.

## Project Creation and Setup

This project was created using the NestJS CLI:

```bash
$ nest new graphql-project
```

NestJS uses Express under the hood by default (though it also supports Fastify). For this CRUD application, we're using the Express framework.

## Project Structure and Flow

```
src/
├── main.ts           # Application entry point
├── app.module.ts     # Root module of the application
├── app.controller.ts # Controller handling HTTP requests
└── app.service.ts    # Service containing business logic
```

### Application Flow

1. `main.ts`: Bootstrap file that creates the NestJS application
2. `app.module.ts`: Root module that imports and configures application components
3. `app.controller.ts`: Handles HTTP requests and routes them to the service
4. `app.service.ts`: Contains business logic and data manipulation

### Key Concepts

#### Controllers
Controllers handle incoming HTTP requests and return responses. In our application, `app.controller.ts` manages these endpoints:

- GET `/user` - Get all users
- GET `/user/:id` - Get user by ID
- GET `/user/delete/:id` - Delete user by ID
- POST `/user/add` - Add new user

#### Decorators
Decorators are used to define metadata about classes and their members:

- `@Controller('user')`: Defines the base route for all endpoints
- `@Get()`, `@Post()`: HTTP method decorators
- `@Param()`: Extracts route parameters
- `@Body()`: Extracts request body data

#### Injectable Services
The `@Injectable()` decorator marks a class as available for dependency injection. Our `AppService` is injected into the `AppController`, demonstrating NestJS's dependency injection system.

## NestJS vs Express Comparison

### Routing Comparison
```typescript
// Express Routing
const express = require('express');
const router = express.Router();

router.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  // Handle request
});

// NestJS Routing
@Controller('user')
export class AppController {
  @Get(':id')
  getUser(@Param('id') id: string) {
    // Handle request
  }
}
```

### Middleware Implementation
```typescript
// Express Middleware
app.use((req, res, next) => {
  console.log('Middleware in Express');
  next();
});

// NestJS Middleware
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Middleware in NestJS');
    next();
  }
}
```

### Key Differences
1. **Architecture**
   - Express: Minimal, unopinionated framework
   - NestJS: Full-featured framework with built-in architectural patterns

2. **TypeScript Support**
   - Express: Requires additional setup for TypeScript
   - NestJS: Built with TypeScript, full support out of the box

3. **Dependency Injection**
   - Express: Manual dependency management
   - NestJS: Built-in dependency injection system

4. **Structure**
   - Express: Flexible, developer defines structure
   - NestJS: Opinionated, modular structure with decorators

## Understanding NestFactory

NestFactory is the core class used to create a Nest application instance. Here's what happens under the hood:

```typescript
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
```

### NestFactory Process Flow
1. **Platform Detection**
   - Automatically detects and initializes Express (default) or Fastify
   - Creates HTTP adapter for the chosen platform

2. **Module Initialization**
   - Scans the root module (AppModule) for dependencies
   - Creates dependency injection container
   - Resolves and instantiates all providers

3. **Middleware Setup**
   - Applies global middleware
   - Sets up core middleware (body parser, cors, etc.)

4. **Route Registration**
   - Scans controllers for route decorators
   - Maps routes to Express/Fastify handler functions
   - Sets up parameter binding and pipes

5. **Server Initialization**
   - Creates HTTP server instance
   - Binds to specified port
   - Starts listening for requests

### Behind the Scenes
```typescript
// What NestFactory.create() does internally:
1. Creates IoC container
2. Instantiates core services
3. Loads modules and resolves dependencies
4. Creates Express/Fastify instance
5. Registers middleware and routes
6. Returns configured Nest application
```

## Understanding NestJS Modules

### Module Structure
```
┌──────────────────────────────────────────┐
│              App Module                  │
│  ┌────────────────┐  ┌────────────────┐ │
│  │   Controller   │  │    Service     │ │
│  │  (Routes)      │  │  (Business     │ │
│  │               ◄├──┤   Logic)       │ │
│  └────────────────┘  └────────────────┘ │
│           ▲                  ▲          │
│           │                  │          │
│  ┌────────┴───────┐  ┌──────┴───────┐  │
│  │  Imports       │  │  Exports     │  │
│  │  (Other       │  │  (Share      │  │
│  │   Modules)    │  │   Features)   │  │
│  └────────────────┘  └──────────────┘  │
└──────────────────────────────────────────┘
```

### Module Decorator Structure
```typescript
@Module({
  imports: [],     // Import other modules
  controllers: [], // Route handlers
  providers: [],   // Services, repositories, factories
  exports: []      // Features to share with other modules
})
```

### Module Types and Purpose

1. **Feature Modules**
```typescript
// users/users.module.ts
@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService]
})
export class UsersModule {}
```

2. **Shared Modules**
```typescript
// shared/shared.module.ts
@Module({
  imports: [CommonModule],
  providers: [SharedService],
  exports: [SharedService, CommonModule]
})
export class SharedModule {}
```

3. **Root Module (App Module)**
```typescript
// app.module.ts
@Module({
  imports: [
    UsersModule,
    SharedModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

### Module Relationships

```
┌─────────────────────────────────────┐
│            App Module              │
│   ┌──────────┐     ┌──────────┐   │
│   │  Users   │     │  Shared  │   │
│   │  Module  │     │  Module  │   │
│   └──────────┘     └──────────┘   │
│        │               │          │
│    ┌───┴───┐       ┌──┴───┐      │
│    │Service│       │Common │      │
│    └───────┘       │Module│      │
│                    └──────┘      │
└─────────────────────────────────────┘
```

### Key Module Concepts

1. **Encapsulation**
   - Modules encapsulate providers by default
   - Providers are only visible within their module unless exported

2. **Sharing Modules**
```typescript
@Module({
  imports: [SharedModule],  // Import shared features
  exports: [SharedModule]   // Re-export for other modules
})
```

3. **Global Modules**
```typescript
@Global()  // Make module available everywhere
@Module({
  providers: [GlobalService],
  exports: [GlobalService],
})
export class GlobalModule {}
```

4. **Dynamic Modules**
```typescript
@Module({})
export class ConfigModule {
  static register(options: ConfigOptions): DynamicModule {
    return {
      module: ConfigModule,
      providers: [
        {
          provide: 'CONFIG_OPTIONS',
          useValue: options,
        },
      ],
      exports: ['CONFIG_OPTIONS'],
    };
  }
}
```

### Best Practices

1. **Module Organization**
   - Keep related functionality together
   - One feature per module
   - Clear separation of concerns

2. **Module Boundaries**
   - Export only what's necessary
   - Keep internal implementation details private
   - Use interfaces for public APIs

3. **Module Dependencies**
   - Import only what's needed
   - Avoid circular dependencies
   - Use shared modules for common functionality

## Routing in NestJS vs Express

### Express Router File Approach
```javascript
// routes/users.js (Express)
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  // Handle get all users
});

router.get('/:id', (req, res) => {
  // Handle get user by id
});

router.post('/', (req, res) => {
  // Handle create user
});

module.exports = router;

// app.js (Express)
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);
```

### NestJS Controller Approach
```typescript
// users.controller.ts (NestJS)
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  getAllUsers() {
    // Handle get all users
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    // Handle get user by id
  }

  @Post()
  createUser(@Body() user: CreateUserDto) {
    // Handle create user
  }
}
```

### Key Differences

1. **File Organization**
   - Express: Requires separate router files and manual route registration
   - NestJS: Routes are automatically registered through decorators in controllers

2. **Route Registration**
   ```typescript
   // Express - Manual registration
   app.use('/users', userRoutes);

   // NestJS - Automatic through module system
   @Module({
     controllers: [UsersController]
   })
   export class UsersModule {}
   ```

3. **Route Parameters**
   ```typescript
   // Express
   router.get('/:id', (req, res) => {
     const id = req.params.id;
   });

   // NestJS - Type-safe parameter extraction
   @Get(':id')
   getUser(@Param('id') id: string) {
   ```

4. **Request Body Handling**
   ```typescript
   // Express
   router.post('/', (req, res) => {
     const userData = req.body;
   });

   // NestJS - Automatic validation with DTOs
   @Post()
   createUser(@Body() user: CreateUserDto) {
   ```

### Benefits of NestJS Approach

1. **Decorator-based Routing**
   - Clean, declarative syntax
   - Type-safe parameter extraction
   - Automatic request parsing

2. **Modular Organization**
   - Routes are part of controllers
   - Controllers are part of modules
   - Better code organization

3. **Built-in Validation**
   - DTO-based validation
   - Automatic request body parsing
   - Type checking at compile time

4. **Enhanced Maintainability**
   - No need for separate route files
   - Clear structure and responsibility
   - Easy to test and modify

### When to Use Separate Route Files in NestJS

While separate route files aren't typically needed in NestJS, you might want to split controllers for large features:

```typescript
// users/
├── controllers/
│   ├── users.controller.ts      // Main user operations
│   ├── user-profile.controller.ts // Profile-specific routes
│   └── user-settings.controller.ts // Settings-specific routes
├── services/
└── users.module.ts

@Module({
  controllers: [
    UsersController,
    UserProfileController,
    UserSettingsController
  ],
  providers: [UsersService]
})
export class UsersModule {}
```

## API Endpoints

### Get All Users
```http
GET /user
```

### Get User by ID
```http
GET /user/{id}
```

### Add New User
```http
POST /user/add
Body: { "name": "string" }
```

### Delete User
```http
GET /user/delete/{id}
```

## Data Structure

The application manages users with this structure:
```typescript
{
  id: number;
  name: string;
}

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
