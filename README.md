# Claude Skills Creator

<div align="center">

**A powerful web platform for creating, managing, and exporting custom Claude AI skills**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Latest-green?style=flat&logo=supabase)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## 🎯 Overview

**Claude Skills Creator** is a comprehensive platform that enables developers and AI enthusiasts to create custom Claude AI skills with an intuitive visual interface. Build professional skill packages complete with metadata, input/output configurations, prompts, and documentation—all exportable as ready-to-use ZIP files.

Whether you're building code review assistants, content generators, or specialized AI tools, Claude Skills Creator streamlines the entire skill development workflow.

---

## ✨ Features

### 🎨 **Visual Skill Builder**
- **Multi-tab Interface** with 4 specialized sections:
  - 📝 **Metadata Tab**: Define skill details, categories, tags, and features
  - ⚙️ **Inputs & Outputs Tab**: Configure 9 input types and 4 output formats
  - ✍️ **Prompt & Docs Tab**: Write prompts with Monaco editor integration
  - 👁️ **Preview Tab**: Live preview of your skill package

### 🔧 **Powerful Input System**
Support for 9 different input types:
- Text & Textarea
- Select (Dropdown) & Multi-select
- Slider & Toggle
- File Upload
- Code Editor
- Markdown Editor

### 📦 **Export & Publishing**
- **One-click ZIP Export** with complete skill package
- **Save as Draft** for later editing
- **Publish Skills** to make them publicly available
- Auto-generated `skill.json`, `README.md`, and `SKILL_PROMPT.md`

### 🔐 **Authentication & Security**
- Secure user authentication with Supabase
- Row Level Security (RLS) on all database tables
- Protected routes with middleware
- Input validation with Zod schemas

### 💼 **Skill Management**
- Personal dashboard with statistics
- Manage all your skills in one place
- Edit existing skills
- Track downloads and engagement

### 🎓 **Developer-Friendly**
- **Monaco Editor** integration for professional code editing
- **Template System** for quick-start prompts
- **Real-time Validation** with instant feedback
- **Type-safe** with TypeScript throughout

---

## 🖼️ Demo

> **Note**: Screenshots and demo videos coming soon!

<!-- Add screenshots here -->

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Supabase Account** (free tier works great)

### Quick Start

1. **Clone the repository**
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
   
   Edit `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

4. **Set up the database**
   
   Run the SQL migrations in your Supabase project (see [INSTALLATION.md](./INSTALLATION.md) for detailed instructions)

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

📚 **For detailed installation instructions, see [INSTALLATION.md](./INSTALLATION.md)**

---

## 📖 Usage

### Creating Your First Skill

1. **Register/Login** to the platform
2. Click **"Create Skill"** from the dashboard
3. **Fill out the Metadata tab**:
   - Skill name, summary, and description
   - Category, difficulty level, and tags
   - Benefits and features
4. **Configure Inputs & Outputs**:
   - Add input fields with various types
   - Define output formats
5. **Write Your Prompt**:
   - Use the Monaco editor for professional editing
   - Apply quick-start templates
6. **Preview Your Skill**:
   - Review the complete package structure
   - Check the generated `skill.json`
7. **Export or Publish**:
   - Download as ZIP for immediate use
   - Save as draft for later
   - Publish to make it available

### Example Workflow

```markdown
1. Create a "Code Review Assistant" skill
2. Add textarea input for code
3. Add select input for programming language
4. Write a prompt instructing Claude to review code
5. Preview the skill package
6. Export as code-review-assistant.zip
7. Use the skill with Claude!
```

---

## 🛠️ Tech Stack

### Frontend
- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first styling
- **[Framer Motion](https://www.framer.com/motion/)** - Animations
- **[Monaco Editor](https://microsoft.github.io/monaco-editor/)** - Code editing

### Backend & Database
- **[Supabase](https://supabase.com/)** - Authentication & PostgreSQL database
- **[Supabase Auth](https://supabase.com/auth)** - User authentication
- **[Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)** - Data security

### Libraries & Tools
- **[Zod](https://zod.dev/)** - Schema validation
- **[React Hook Form](https://react-hook-form.com/)** - Form management
- **[JSZip](https://stuk.github.io/jszip/)** - ZIP file generation
- **[Zustand](https://zustand-demo.pmnd.rs/)** - State management
- **[Lucide React](https://lucide.dev/)** - Icon library

---

## 📁 Project Structure

```
claude-skills-creator/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Authentication routes
│   ├── (dashboard)/         # Protected dashboard routes
│   ├── (public)/            # Public routes
│   └── api/                 # API endpoints
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── skill-builder/       # Skill builder components
│   └── layout/              # Layout components
├── lib/                     # Utility libraries
│   ├── supabase/           # Supabase clients
│   ├── validators/         # Zod validation schemas
│   └── utils/              # Helper functions
├── types/                   # TypeScript type definitions
├── hooks/                   # Custom React hooks
├── store/                   # Zustand state stores
├── supabase/               # Database migrations
│   └── migrations/         # SQL migration files
└── public/                 # Static assets
```

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for details on how to contribute to this project.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 👨‍💻 About the Creator

**Claude Skills Creator** was created by **B N Pramodh**, a passionate developer and AI enthusiast dedicated to making AI development more accessible and efficient.

Pramodh specializes in building innovative tools that bridge the gap between complex AI capabilities and user-friendly interfaces. With a focus on developer experience and practical applications, he creates solutions that empower others to leverage AI technology effectively.

**Connect with Pramodh:**
- 💼 LinkedIn: [linkedin.com/in/pramodh](https://linkedin.com/in/pramodh)
- 🌐 Portfolio: Coming soon!

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/) and [Supabase](https://supabase.com/)
- Inspired by the Claude AI ecosystem
- Thanks to the open-source community

---

## �� Support

If you encounter any issues or have questions:
- 📧 Open an issue on GitHub
- 💬 Check existing discussions
- 📖 Review the [INSTALLATION.md](./INSTALLATION.md) guide

---

<div align="center">

**Made with ❤️ by B N Pramodh**

⭐ Star this repo if you find it helpful!

</div>
