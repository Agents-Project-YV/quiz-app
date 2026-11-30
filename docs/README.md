# Quiz App - Documentation Index

Welcome to the Quiz App documentation! This folder contains comprehensive guides for developers, users, and API consumers.

## Table of Contents

- [Overview](#overview)
- [Available Documentation Files](#available-documentation-files)
- [Quick Links](#quick-links)

---

## Overview

The **Quiz App** is a Python-based interactive quiz platform built with FastAPI for creating, managing, and taking quizzes. This documentation suite provides:

- 📘 **Comprehensive project overview** for developers and contributors
- 🔧 **API reference documentation** with detailed endpoint specifications
- 💻 **Developer guide** covering code structure, testing, and deployment workflows
- 📊 **Architecture diagrams** and system design patterns

---

## Available Documentation Files

| File | Type | Description | Status |
|------|------|-------------|--------|
| [`README.md`](./README.md) | Index | Documentation index and table of contents | ✅ Complete |
| [`QUIZZ_APP_README.md`](./QUIZZ_APP_README.md) | Project Overview | High-level project description, features, installation guide | ✅ Complete |
| [`API_REFERENCE.md`](./API_REFERENCE.md) | API Reference | Detailed FastAPI endpoint documentation with examples | ✅ Complete |
| [`DEVELOPER_GUIDE.md`](./DEVELOPER_GUIDE.md) | Developer Guide | Architecture, code structure, testing, deployment guidance | ✅ Complete |

---

## Quick Links

### 📘 For New Users & Contributors

- **Start Here**: [QUIZZ_APP_README.md](./QUIZZ_APP_README.md)
  - Project overview
  - Installation steps (Python & Docker)
  - Configuration examples

### 🔧 For API Developers

- **API Reference**: [API_REFERENCE.md](./API_REFERENCE.md)
  - All available endpoints
  - Authentication methods
  - Request/response examples
  - Error handling best practices

- **Development Guide**: [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)
  - Architecture overview
  - Code structure conventions
  - Testing strategy guide
  - Deployment workflows

### 📚 Additional Resources

#### Quick Start Guide

For developers who want to get up and running quickly:

```bash
# Clone repository
git clone https://github.com/Agents-Project-YV/quiz-app.git

# Navigate to project directory
cd quiz-app

# Install dependencies
pip install -r requirements.txt

# Start development server
uvicorn src.main:app --reload
```

#### API Documentation (Live)

View the interactive API documentation online at:

| Interface | URL | Description |
|-----------|-----|-------------|
| Swagger UI | `http://localhost:8000/docs` | Interactive API explorer with code examples |
| ReDoc | `http://localhost:8000/redoc` | Human-readable API specification |
| OpenAPI Spec | `http://localhost:8000/openapi.json` | Machine-readable API spec for integration |

#### Latest Version Info

- **Current Version**: v1.0.0
- **Last Updated**: November 30, 2024
- **GitHub Repository**: https://github.com/Agents-Project-YV/quiz-app

---

## Documentation Structure

### 📁 /docs/ Folder Structure

```
docs/
├── README.md                    # This file - documentation index
├── API_REFERENCE.md             # Detailed API endpoint specifications
├── DEVELOPER_GUIDE.md           # Developer working guidelines
└── QUIZZ_APP_README.md          # Project overview and user guide
```

#### Documentation Standards

| Document | Audience | Content Focus |
|----------|----------|---------------|
| `README.md` | All | Navigation hub, quick links |
| `QUIZZ_APP_README.md` | Users & Contributors | High-level overview, installation |
| `API_REFERENCE.md` | API Developers | Endpoint specs, auth, examples |
| `DEVELOPER_GUIDE.md` | Developers | Architecture, testing, deployment |

### Documentation Version Control

#### Version Tagging

- **Current**: v1.0.0 (November 2024)
- **Next**: v1.1.0 (planned Q1 2025)

#### Commit Guidelines

When updating documentation:

```bash
# Update docs only
git add docs/

# Use conventional commit for docs
git commit -m "docs: update installation guide with Docker examples"
```

---

## Contributing to Documentation

### How to Contribute Documentation

1. **Fork the repository** on GitHub
2. **Create a feature branch**: `git checkout -b docs/update-readme-installation`
3. **Update documentation** following markdown conventions
4. **Test locally**: View docs in browser at `http://localhost:8000/docs`
5. **Commit with clear message**: `docs: add Docker installation example to README.md`
6. **Submit pull request** for code review

### Documentation Standards

#### Markdown Conventions

✅ **Do Use**:
- `![image]()` syntax for diagrams
- Code blocks with syntax highlighting
- Tables with headers and columns
- Links with markdown format `[text](URL)`

❌ **Don't Use**:
- Raw HTML (unless using fenced code block)
- Unlinked images without alt text
- Mixed formatting styles

#### Example: API Documentation Example

```markdown
## Create New Quiz

**Endpoint**: `POST /api/v1/quizzes`

### Request Body

```json
{
  "title": "Python Basics Quiz",
  "description": null,
  "time_limit_seconds": 900,
  "questions": [
    {
      "question_text": "What is the correct way to print in Python?",
      "options": [
        {"text": "print(\"Hello\")"},
        {"text": "print('Hello')"}
      ],
      "answer_index": 0,
      "explanation": "print() uses parentheses for arguments"
    }
  ]
}
```

### Response

| Field | Type | Description |
|-------|------|-------------|
| `quiz_id` | integer | Unique identifier for the created quiz |
| `title` | string | Quiz title (echoed back) |
| `created_at` | datetime | ISO 8601 timestamp of creation |

#### Example Response

```json
{
  "quiz_id": 123456,
  "title": "Python Basics Quiz",
  "description": null,
  "time_limit_seconds": 900,
  "created_at": "2024-11-30T14:28:07Z"
}
```

### Headers Required

| Header | Value | Description |
|--------|-------|-------------|
| Authorization | Bearer TOKEN | JWT token for API access |
| Content-Type | application/json | JSON data format |

> **Note**: This endpoint requires authentication. Unauthorized users will receive a 401 response code.

---

## Documentation Maintenance

### Updating Documentation

#### Version Control Best Practices

```bash
# Before committing docs changes
git add docs/README.md
git commit -m "docs: update README with latest Docker deployment steps"
```

#### CI Integration

All documentation changes are validated through:

- GitHub Actions linting checks
- Automated markdown syntax validation
- Build pipeline integration

### Dead Documentation Cleanup

Remove outdated documentation files:

```bash
# Delete obsolete docs
rm docs/OLD_DOCUMENTATION.md  # Never commit to version control!
```

#### Deprecation Notice Pattern

When marking old documentation as deprecated:

```markdown
> ⚠️ **DEPRECATED**
>
> This section is no longer maintained. Refer to [Current Docs](docs/README.md) for updated information.
>
> - Deprecated on: YYYY-MM-DD
> - Replaced by: docs/API_REFERENCE.md (v1.0.0)
```

---

## Getting Help

### Documentation Issues Report Path

If you find errors or have questions:

1. **Open an issue** in the repository issues tab
2. **Tag documentation section**: `docs` as the label
3. **Reference this file**: e.g., `#QUIZZ_APP_README.md`

### Common Questions Answered

#### Q: How do I set up Docker for development?

A: See [Installation](./QUIZZ_APP_README.md#installation) section or run:
```bash
docker build -t quiz-app-dev .
docker run -p 7860:8000 --rm -it quiz-app-dev
```

#### Q: What are the supported Python versions?

A: Python 3.7+ (see [Requirements](./QUIZZ_APP_README.md#requirements))

#### Q: How do I access interactive API docs?

A: Visit `http://localhost:8000/docs` when development server is running

---

## License

This documentation is licensed under the same MIT License as the project. By using or referencing this documentation, you agree to follow these terms.

---

**Document Version**: v1.0.0  
**Last Updated**: November 30, 2024  
**Author**: YoniVi  
**Status**: ✅ Production-ready documentation index

> For questions or feedback about this documentation, please refer to the [GitHub Issues](https://github.com/Agents-Project-YV/quiz-app/issues) page.