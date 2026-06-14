# Contributing Guide

Thank you for your interest in contributing to the Real Estate Manager project! This guide will help you understand how to contribute effectively.

## Getting Started

### Prerequisites
- Node.js 20+
- Git
- PostgreSQL (or Docker)
- Code editor (VS Code recommended)

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/realestate-manager.git
   cd realestate-manager
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Set Up Development Environment**
   ```bash
   # Using Docker Compose (recommended)
   docker-compose up -d
   
   # Or manually
   cd backend && npm install && npm run dev
   cd ../frontend && npm install && npm run dev
   ```

## Contribution Workflow

### 1. Making Changes

- Make focused, atomic commits
- Follow the code style conventions (see below)
- Update tests for new functionality
- Update documentation as needed

### 2. Code Style

#### Backend (TypeScript/Node.js)
- Use TypeScript for all backend code
- Follow ESLint configuration
- Use camelCase for variables and functions
- Use PascalCase for classes and types
- Add JSDoc comments for public APIs

```typescript
/**
 * Fetches a property by ID
 * @param id - Property ID
 * @returns Property object or null if not found
 */
export async function getPropertyById(id: string): Promise<Property | null> {
  // Implementation
}
```

#### Frontend (React/TypeScript)
- Use functional components with hooks
- Use camelCase for variables and functions
- Use PascalCase for components
- Keep components small and focused
- Use Tailwind CSS for styling

```typescript
interface PropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
}) => {
  return (
    // JSX
  );
};
```

### 3. Testing

- Write tests for new features
- Ensure existing tests pass
- Aim for at least 80% code coverage

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### 4. Documentation

- Update README.md if changing functionality
- Add comments for complex logic
- Update DEPLOYMENT.md if deployment changes
- Keep API documentation current

## Commit Messages

Follow conventional commit format:

```
type(scope): subject

body

footer
```

### Types
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring without feature changes
- `perf`: Performance improvements
- `test`: Test additions or changes
- `chore`: Build, CI, or dependency updates

### Examples

```
feat(auth): add OAuth integration

- Added Google and GitHub OAuth providers
- Updated auth middleware to support OAuth
- Created OAuth configuration service

Closes #123
```

```
fix(api): resolve database connection timeout

The connection pool was exhausted under high load.
Increased pool size from 5 to 20.
```

## Pull Request Process

1. **Create a Pull Request** on GitHub with a descriptive title
2. **Fill in the PR template** with:
   - Description of changes
   - Type of change (feature, fix, etc.)
   - Checklist completion
   - Related issues

3. **Code Review**
   - Address reviewer comments
   - Keep commits clean and organized
   - Don't force-push after review starts

4. **Merge**
   - Ensure all CI checks pass
   - Get approval from maintainers
   - Use "Squash and merge" for single features

## Code Review Guidelines

### For Authors
- Keep PRs focused and manageable (< 500 lines ideally)
- Respond to all feedback
- Ask questions if feedback is unclear
- Be open to suggestions

### For Reviewers
- Be constructive and respectful
- Focus on code quality, not style
- Suggest improvements, don't demand
- Approve when satisfied

## Issues

### Reporting Bugs

Use the bug report template:

```markdown
## Description
Brief description of the bug

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: Windows/Mac/Linux
- Node version: 
- Browser: 

## Screenshots/Logs
If applicable, add screenshots or error logs
```

### Requesting Features

Use the feature request template:

```markdown
## Description
Detailed description of the requested feature

## Motivation
Why this feature is needed

## Proposed Solution
How the feature should work

## Alternatives
Any alternative approaches considered
```

## Development Tips

### Backend Development

```bash
# Watch mode for automatic rebuilding
cd backend
npm run dev

# Check TypeScript compilation
npm run build

# Run linter
npm run lint

# Database migrations
npm run prisma:migrate

# Database shell
docker-compose exec db psql -U realestate_user -d realestate_db
```

### Frontend Development

```bash
# Development server with hot reload
cd frontend
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Useful Docker Commands

```bash
# View all running containers
docker-compose ps

# View logs for specific service
docker-compose logs -f backend

# Execute command in container
docker-compose exec backend npm run prisma:migrate

# Rebuild all images
docker-compose build

# Remove all containers and volumes
docker-compose down -v
```

## Performance Considerations

- Use database indexes for frequently queried fields
- Implement pagination for large datasets
- Cache API responses appropriately
- Optimize frontend bundle size
- Use lazy loading for components
- Minimize database queries per request

## Security Practices

- Never commit `.env` files
- Validate all user inputs
- Use parameterized queries (Prisma handles this)
- Sanitize HTML content
- Implement rate limiting for APIs
- Use HTTPS in production
- Keep dependencies updated

## Project Structure

```
realestate-manager/
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   ├── config.ts
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── ...
│   ├── prisma/
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── DEPLOYMENT.md
└── README.md
```

## Useful Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## Questions?

- Check existing issues and discussions
- Create a new discussion for questions
- Reach out to maintainers

---

Thank you for contributing to Real Estate Manager! 🎉
