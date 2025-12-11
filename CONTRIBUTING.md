# Contributing to Claude Skills Creator

First off, thank you for considering contributing to Claude Skills Creator! 🎉

It's people like you that make Claude Skills Creator such a great tool. We welcome contributions from everyone, whether it's a bug report, feature suggestion, documentation improvement, or code contribution.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

---

## 📜 Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

---

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** to demonstrate the steps
- **Describe the behavior you observed** and what you expected
- **Include screenshots or GIFs** if applicable
- **Include your environment details** (OS, Node version, browser, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the suggested enhancement
- **Explain why this enhancement would be useful**
- **List any alternative solutions** you've considered
- **Include mockups or examples** if applicable

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch** from `main`
3. **Make your changes**
4. **Test thoroughly**
5. **Submit a pull request**

---

## 🛠️ Development Setup

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Git
- Supabase account

### Setup Steps

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/pramodh/claude-skills-creator.git
   cd claude-skills-creator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your Supabase credentials in `.env.local`

4. **Set up the database**
   
   Follow the instructions in [INSTALLATION.md](INSTALLATION.md) to set up Supabase

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

---

## �� Coding Standards

### TypeScript

- **Use TypeScript** for all new code
- **Define proper types** - avoid `any` when possible
- **Use interfaces** for object shapes
- **Export types** that might be reused

Example:
```typescript
interface SkillMetadata {
  name: string;
  slug: string;
  summary: string;
  description?: string;
}
```

### React Components

- **Use functional components** with hooks
- **Keep components focused** - single responsibility
- **Extract reusable logic** into custom hooks
- **Use proper prop types**

Example:
```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  // Component logic
}
```

### File Naming

- **Components**: PascalCase (e.g., `SkillBuilder.tsx`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Hooks**: camelCase with `use` prefix (e.g., `useSkillForm.ts`)
- **Types**: PascalCase (e.g., `SkillTypes.ts`)

### Code Style

- **Use 2 spaces** for indentation
- **Use semicolons**
- **Use single quotes** for strings
- **Add trailing commas** in multi-line objects/arrays
- **Follow ESLint rules** - run `npm run lint` before committing

### Comments

- **Write self-documenting code** when possible
- **Add comments** for complex logic
- **Use JSDoc** for functions that need documentation

Example:
```typescript
/**
 * Generates a URL-friendly slug from a skill name
 * @param name - The skill name to convert
 * @returns A lowercase, hyphenated slug
 */
export function generateSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-');
}
```

---

## 📝 Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(skill-builder): add markdown editor input type

fix(auth): resolve login redirect issue

docs(readme): update installation instructions

refactor(components): extract common button styles

test(api): add tests for skill export endpoint
```

### Commit Best Practices

- **Keep commits atomic** - one logical change per commit
- **Write clear commit messages** - explain what and why
- **Reference issues** when applicable (e.g., "Fixes #123")

---

## 🔄 Pull Request Process

### Before Submitting

1. **Update documentation** if needed
2. **Add tests** for new features
3. **Run linter**: `npm run lint`
4. **Test locally**: `npm run dev`
5. **Build successfully**: `npm run build`

### PR Guidelines

1. **Create a descriptive title**
   - Good: "Add multi-select input type to skill builder"
   - Bad: "Update files"

2. **Provide a detailed description**
   - What changes were made?
   - Why were these changes necessary?
   - How were they tested?
   - Screenshots (if UI changes)

3. **Link related issues**
   - Use "Fixes #123" or "Closes #456"

4. **Keep PRs focused**
   - One feature/fix per PR
   - Avoid mixing unrelated changes

5. **Respond to feedback**
   - Address review comments promptly
   - Be open to suggestions

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
How was this tested?

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests passing
```

---

## 🐛 Reporting Bugs

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Node version: [e.g., 18.17.0]
- App version: [e.g., 1.0.0]

**Additional context**
Any other relevant information.
```

---

## 💡 Suggesting Features

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Alternative solutions or features you've considered.

**Additional context**
Mockups, examples, or other context.
```

---

## 🏗️ Project Structure

Understanding the project structure will help you contribute effectively:

```
claude-skills-creator/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Protected pages
│   ├── (public)/          # Public pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── skill-builder/    # Skill builder specific
│   └── layout/           # Layout components
├── lib/                   # Utilities and helpers
│   ├── supabase/         # Supabase clients
│   ├── validators/       # Zod schemas
│   └── utils/            # Helper functions
├── types/                 # TypeScript definitions
├── hooks/                 # Custom React hooks
├── store/                 # State management
└── supabase/             # Database migrations
```

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests

- Write tests for new features
- Update tests when changing existing features
- Aim for good coverage, but focus on critical paths
- Use descriptive test names

Example:
```typescript
describe('generateSlug', () => {
  it('should convert name to lowercase slug', () => {
    expect(generateSlug('My Skill')).toBe('my-skill');
  });

  it('should handle multiple spaces', () => {
    expect(generateSlug('My   Skill')).toBe('my-skill');
  });
});
```

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## 🙏 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort!

If you have questions, feel free to:
- Open a discussion on GitHub
- Reach out to the maintainers
- Check existing issues and PRs

---

**Happy Contributing! 🚀**

Created by B N Pramodh | [LinkedIn](https://linkedin.com/in/pramodh)
