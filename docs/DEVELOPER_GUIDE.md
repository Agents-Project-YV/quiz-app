# Quiz App - Developer Guide

This document provides comprehensive development guidelines for the Quiz App project, covering code structure, best practices, testing strategies, and deployment workflows.

## Table of Contents

- [Overview](#overview)
- [Development Environment Setup](#development-environment-setup)
- [Architecture Overview](#architecture-overview)
- [Code Structure Guidelines](#code-structure-guidelines)
- [API Development Guidelines](#api-development-guidelines)
- [Database Design & Queries](#database-design--queries)
- [Testing Strategy](#testing-strategy)
- [Deployment Workflow](#deployment-workflow)
- [CI/CD Pipeline](#cicd-pipeline)
- [Version Control & Branching](#version-control--branching)

---

## Overview

The Quiz App is built as a modern, scalable FastAPI application designed for creating and managing interactive quizzes. It uses Python's robust ecosystem with emphasis on clean code principles, modularity, and scalability.

### Key Technical Decisions

| Decision | Reason |
|----------|--------|
| **FastAPI Framework** | High performance, async support, automatic OpenAPI documentation |
| **SQLite Database** | Lightweight, zero-config setup for development; easy to upgrade to PostgreSQL later |
| **Pydantic Models** | Built-in data validation and type hints |
| **JWT Authentication** | Stateless authentication with token-based security |
| **Docker Containerization** | Consistent environments across CI/CD pipelines |

---

## Development Environment Setup

### Prerequisites

Before starting development, ensure you have:

- Python 3.7+ installed
- Git version >=2.20.0
- Virtual environment support (venv)
- Docker installed (for containerized development)

### Local Development Setup

#### Step 1: Create Virtual Environment

```bash
# On macOS/Linux
python -m venv .venv
source .venv/bin/activate

# On Windows
python -m venv .venv
.venv\Scripts\activate
```

#### Step 2: Install Dependencies

```bash
pip install -r requirements.txt
pip install -r test_requirements.txt  # For testing tools
```

#### Step 3: Configure Development Environment

Create `env.development`:

```bash
# .env.development
APP_NAME=Quiz App Dev
DEBUG=True
SECRET_KEY=dev-secret-key-change-in-production
DATABASE_URL=sqlite:///./dev_quiz.db
FLASK_ENV=development
TESTING=True
```

#### Step 4: Start Development Server

```bash
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

### Docker Development Setup

For containerized development:

```bash
# Build and run locally
docker build -t quiz-app-dev .
docker run -p 7860:8000 --rm -it quiz-app-dev

# Alternative approach with volumes
docker run -p 7860:8000 -v $(pwd)/src:/app/src -v $(pwd)/docs:/app/docs quiz-app-dev
```

---

## Architecture Overview

### Application Layers

The Quiz App follows a layered architecture pattern:

```
┌─────────────────────────────────────────┐
│           API Layer                      │  ← FastAPI endpoints
├─────────────────────────────────────────┤
│         Router Layer                     │  ← Route handlers
├─────────────────────────────────────────┤
│        Core Logic Layer                  │  ← Business logic
├─────────────────────────────────────────┤
│           Model Layer                    │  ← Pydantic models & data access
├─────────────────────────────────────────┤
│         Database Layer                   │  ← SQLAlchemy ORM
└─────────────────────────────────────────┘
```

### Directory Structure Reference

```
quiz-app/
├── src/
│   ├── __init__.py               # Package init
│   ├── main.py                   # Application entry point (FastAPI app)
│   ├── api/                      # API routes and handlers
│   │   ├── v1/                   # Versioned API endpoints (v1/)
│   │   ├── routers/              # Route definitions (routers/)
│   │   └── dependencies.py       # Dependency injection configs
│   ├── core/                     # Core logic and utilities
│   │   ├── config.py             # Configuration management
│   │   └── validation/            # Validation rules
│   ├── models/                    # Pydantic data models & schemas
│   │   ├── quiz_models.py        # Quiz-related models
│   │   └── user_models.py        # User-related models
│   └── database/                  # Database layer
│       ├── base.py               # Base model inheritance
│       └── sessions.py           # Session management
├── tests/                        # Test suite
│   ├── __init__.py
│   ├── test_api_routes.py        # API endpoint tests
│   ├── test_quiz_manager.py       # Quiz logic tests
│   └── test_database_models.py    # Model DB connection tests
├── docs/                         # Project documentation
└── requirements.txt              # Dependencies list
```

### Core Classes Reference

| Class Name | Location | Purpose |
|------------|----------|---------|
| `QuizManager` | `src/core/quiz_manager.py` | Manages quiz creation, modification, deletion |
| `ScoreCalculator` | `src/core/score_calculator.py` | Calculates scores based on answer keys |
| `UserAuth` | `src/core/auth.py` | Handles JWT token generation and validation |
| `LeaderboardService` | `src/core/leaderboard_service.py` | Manages leaderboard rankings |

### State Management Reference

- **App-Level State**: Handled by Pydantic models in `/models/`
- **Database Connection**: Singleton pattern via SQLAlchemy session manager
- **Cache Layer**: Optional Redis integration for frequently accessed quiz data

---

## Code Structure Guidelines

### Naming Conventions

#### Python Module Names (snake_case)

```python
# Correct examples
quiz_manager.py           # Quiz management logic
score_calculator.py       # Scoring calculation functions
auth_handler.py           # Authentication handling code
api_routes_v1.py          # API v1 route handlers (deprecated naming)
core_config.py            # Core configuration file

# Incorrect examples
QuizManager.py            # CamelCase not allowed
API_Routes_V1.py          # Uppercase letters not in module names
create-quiz.py            # Hyphens not in Python files
```

#### Variable & Function Names (snake_case)

```python
# Correct
calculate_quiz_score()     # camelCase for functions is acceptable but snake_case recommended
user_answer_key           # all lowercase with underscores
get_quizz_result()        # snake_case preferred

# Incorrect
CalculateQuizScore()      # CamelCase variable names not allowed
UserAnswerKey             # PascalCase variables not in Python
GetQuizResult()           # Functions can use camelCase but snake_case preferred
```

#### Class Names (camelCase)

```python
class QuizManager:         # camelCase for classes ✓
class UserAuthService:     # camelCase for classes ✓
class ScoreCalculator:     # camelCase for classes ✓
```

> **Note**: Python convention prefers `snake_case` for modules and variables, but `camelCase` for classes.

### Import Organization

#### File-Top-Level Imports (preferred order)

```python
import sys
import os

from typing import Optional
from datetime import datetime

# Third-party packages (alphabetical order)
import pandas as pd
import fastapi
import pydantic
import sqlalchemy

# Local package imports (alphabetical order)
from src.core.config import settings
from src.models.quiz_models import QuizModel, Question

# Application-level dependencies (alphabetical)
from src.api.dependencies import token_validator
from src.database.base import Base
```

#### Type Hinting Requirements

All functions and class methods must have type hints:

```python
def calculate_quiz_score(
    answers: list[int], 
    correct_answers: dict[int, int]
) -> float:
    """Calculate quiz score percentage.
    
    Args:
        answers: List of user's answer indices (e.g., [0, 1, 2])
        correct_answers: Dictionary mapping question IDs to correct answers
        
    Returns:
        Score as percentage (0-100)
        
    Raises:
        ValueError: If inputs are invalid
    """
    
    score = sum(correct_answers.get(a, 0) == a for a in answers)
    return (score / len(answers)) * 100 if answers else 0.0

def get_user_quiz_scores(
    user_id: int 
) -> list[dict[str, Any]]:
    """Retrieve all quiz scores for a user.
    
    Args:
        user_id: The target user's ID
        
    Returns:
        List of score dictionaries with keys 'quiz_id', 'score', 'date'
        
    Raises:
        ValueError: If user_id is negative or exceeds valid range
    """
    return []  # Placeholder implementation
```

> **Note**: Use `from typing import *` to access all types without explicit imports, but explicitly prefer standard library modules over typing module.

### Exception Handling Reference

| Function Name | Usage Context | Recommended Action |
|---------------|---------------|-------------------|
| `handle_api_errors()` | API response handlers | Convert exceptions to standardized HTTP responses |
| `validate_user_input()` | User input validation before processing | Validate before database write operations |
| `secure_token_handler()` | Authentication token handling | Handle JWT decode and validation errors gracefully |

### Logging Configuration

```python
import logging
from loguru import logger

# Configure logger
logger.add(
    "logs/app.log",
    rotation="10 MB", 
    retention="5 days",
    level="INFO"
)

def process_quiz_submission(user_id: int, quiz_data: QuizData):
    """Handle quiz submission with logging."""
    
    logger.info("Quiz submission started")
    
    try:
        # Process logic here...
        result = calculate_score(quiz_data.answers)
        
        logger.info(f"Quiz processed successfully for user {user_id}")
        return result
        
    except ValueError as e:
        logger.error(f"Validation error during quiz processing: {e}")
        raise
        
    except Exception as e:
        logger.exception("Unexpected error occurred in quiz processing")
        raise
```

> **Note**: Avoid `logger.info` for production logs; prefer `logger.warning` and `logger.error` only when issues occur.

---

## API Development Guidelines

### FastAPI Endpoint Conventions

#### 1. Path Format (snake_case)

Use lowercase with underscores, no spaces or hyphens:

```python
@app.post("/api/v1/quizzes")      # Correct ✓
def create_quiz(quiz_data: CreateQuizSchema):
    ...

# Incorrect ✗
@app.post('/api/v1/Quizzes')       # Uppercase not allowed
@app.get('/api/V1/quizzes')        # Uppercase V in path
```

#### 2. Response Format (JSON Schema)

All API responses should follow RESTful conventions:

```python
from fastapi import FastAPI, APIRouter

app = FastAPI()
router = APIRouter(prefix="/api/v1", tags=["Quiz Management"])

class QuizStatusResponse(Schema):
    """Standardized response schema for quiz status."""
    quiz_id: int
    title: str
    status: str | None  # 'draft', 'active', or 'published'
    total_questions: int
    created_at: datetime
```

#### 3. Authentication & Authorization Patterns

```python
from fastapi import Depends, APIRouter
from src.core.dependencies import token_validator

router = APIRouter()

@router.post("/quizzes")
async def create_new_quiz(
    quiz_data: CreateQuizSchema,
    token: str = Depends(token_validator)
):
    """Create a new quiz with user authentication.
    
    Only authenticated users can create quizzes.
    """
```

#### 4. Error Handling Best Practices

```python
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

def handle_validation_errors(exc: RequestValidationError):
    """Handle FastAPI request validation errors."""
    return JSONResponse(
        status_code=422,
        content={
            "status": "invalid_data",
            "message": str(exc),
            "details": exc.errors()
        }
    )

def handle_api_errors(e: Exception):
    """Handle unexpected API errors with 500 status."""
    return JSONResponse(
        status_code=500,
        content={
            "status": "server_error",
            "message": str(e) if not e.args[1].get("internal") else "Internal server error"
        }
    )

# Usage in router handler
@router.patch("/quizzes/{quiz_id}")
async def update_quiz(
    quiz_id: int,
    updates: UpdateQuizSchema,
    token: str = Depends(token_validator)
):
    """Update quiz properties for authenticated user."""
    try:
        # Update logic...
        return {"status": "success", "message": "Quiz updated"}
        
    except ValueError as e:
        raise RequestValidationError({"details": [str(e)]}, errors={})
    except Exception as e:
        raise HTTPException(status_code=500, detail={"error": "Server error"})
```

### Common API Response Status Codes

| Status Code | Description | Usage Case |
|-------------|-------------|------------|
| 200 | OK | Successful read operations |
| 201 | Created | New resource successfully created |
| 400 | Bad Request | Invalid input parameters or malformed JSON |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | User lacks permission for action |
| 404 | Not Found | Resource ID doesn't exist in database |
| 500 | Server Error | Unexpected server error during processing |

### Query Parameter Conventions

```python
@app.get("/quizzes")
async def list_quizzes(
    limit: int = Query(default=10, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    status: str = Query(None)
):
    """List all user quizzes with pagination options."""
```

> **Note**: Use Python's default `int` type for numeric parameters; use string types for boolean flags (e.g., `include_details: bool | None`).

---

## Database Design & Queries

### SQLAlchemy ORM Best Practices

#### 1. Base Model Configuration

```python
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

Base = declarative_base()

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=Base)

def get_db():
    """Get database session with automatic cleanup on return."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

#### 2. Model Definitions with Validation

```python
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

class Quiz(Base):
    __tablename__ = "quizzes"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    time_limit = Column(Integer, default=None)  # in seconds
    
    # Relationships
    user = relationship("User", backref="created_quizzes")
    questions = relationship("Question", back_populates="quiz")

class Question(Base):
    __tablename__ = "questions"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    question_text = Column(String(500), nullable=False)
    options = Column(JSON, nullable=False)  # JSON array of option objects
    answer_index = Column(Integer, nullable=False)
    
    quiz = relationship("Quiz", back_populates="questions")
```

#### 3. Database Query Examples

```python
from src.database.base import get_db

def get_quiz_with_questions(quiz_id: int):
    """Retrieve quiz with associated questions."""
    db = get_db()
    try:
        return (db.query(Quiz)
                .filter_by(id=quiz_id)
                .options(*[rel for rel in Quiz.relationships])
                .all())
        
    finally:
        pass
```

#### 4. Bulk Operations for Performance

For large datasets, use bulk operations to avoid N+1 queries:

```python
def get_quizzes_for_user(user_id: int):
    """Fetch all quizzes by user with optimized query."""
    db = get_db()
    try:
        return (db.query(Quiz)
                .filter_by(user_id=user_id)
                .all())
    finally:
        pass

def delete_quizzes_by_user(user_id: int):
    """Bulk delete quizzes for user."""
    db = get_db()
    try:
        result = db.execute(
            del_stmt().where(User.id == user_id).delete()
        )
        return {"success": True, "rows_deleted": result.rowcount}
    finally:
        pass
```

> **Note**: Use `db.session.bulk_delete_mappings` for bulk deletion operations.

---

## Testing Strategy

### Unit Testing Best Practices

#### 1. Pytest Configuration

```python
# pytest.ini file
[pytest]
addopts = -v --tb=short --cov=src --cov-report=term-missing
asyncio_mode = auto
filterwarnings = error
```

#### 2. Test File Structure

```
tests/
├── __init__.py
├── test_quizz_manager.py        # Quiz manager unit tests
├── test_api_routes.py           # API endpoint integration tests
└── test_database_models.py      # Database model tests
```

#### 3. Writing Effective Tests

**Example: Unit Test for Score Calculation**

```python
import pytest
from src.core.score_calculator import calculate_quiz_score

def test_basic_score_calculation():
    """Test basic score calculation with correct answers."""
    
    def mock_answers(user_answer: int) -> list[int]:
        return [user_answer] * 5
    
    def mock_correct() -> dict:
        return {i: (0 if i % 2 else 1) for i in range(5)}
    
    # Arrange
    answers = mock_answers(0)  # All incorrect answers
    correct_answers = mock_correct()
    
    assert calculate_quiz_score(answers, correct_answers) == 0.0
    
def test_partial_score_calculation():
    """Test calculation with mixed correct/incorrect answers."""
    
    def mock_answers(user_answer: int) -> list[int]:
        return [user_answer] * 5
    
    def mock_correct() -> dict:
        return {i: (1 if i < 3 else 0) for i in range(5)}
    
    # Arrange
    answers = mock_answers(1)  # First 3 correct, last 2 wrong
    correct_answers = mock_correct()
    
    assert calculate_quiz_score(answers, correct_answers) == 60.0
```

**Example: API Endpoint Test**

```python
import pytest
from fastapi.testclient import TestClient
from src.main import app as main_app
from src.core.dependencies import token_validator

@pytest.fixture
def client():
    return TestClient(main_app.app)

def test_create_quiz_valid_request(client):
    """Test creating quiz with valid request."""
    
    # Given valid data
    create_data = {
        "title": "Python Basics Quiz",
        "description": "Test description",
        "time_limit_seconds": 900,
        "questions": []
    }
    
    # When sending request
    response = client.post(
        "/api/v1/quizzes", 
        json=create_data
    )
    
    # Then assert success status and response structure
    assert response.status_code == 201
    data = response.json()
    assert "quiz_id" in data
```

#### 4. Running Test Suites

**Run complete test suite**:

```bash
python -m pytest tests/ --cov=src --cov-report=term-missing
```

**Run specific module**:

```bash
python -m pytest tests/test_quizz_manager.py -v
```

**With coverage reporting**:

```bash
pytest tests/ --cov=src --cov-report=xml --cov-report=html
```

> **Note**: Coverage reports can be viewed in `coverage.html` or downloaded to XML format for CI integration.

### Testing Integration & API Endpoints

#### 1. Docker-Based Test Container Setup

For testing with full database:

```bash
# Start test container with SQLLite
docker run -d --name quiz-app-test -p 8001:8000 \
  -v $(pwd)/tests:/app/tests \
  -e DATABASE_URL=sqlite:///./test_quiz.db \
  -e SECRET_KEY=test-dev-key-1234567890 \
  quiz-app:test-image

# Test API endpoints with mocked database
pytest tests/test_api_routes.py --mode=full -v
```

#### 2. Mocking External Dependencies

```python
from unittest.mock import patch, MagicMock

def test_leaderboard_calculation(client):
    """Test leaderboard calculation with mocked data."""
    
    with patch("src.core.leaderboard_service.db_manager.get_user_quizzes") as mock_db:
        # Mock return value
        mock_db.return_value = [
            {"user_id": 1, "score": 90, "date": "2024-11-30"},
            {"user_id": 2, "score": 85, "date": "2024-11-29"}
        ]
        
        # Execute test
        response = client.get("/api/v1/leaderboard")
        
        assert response.status_code == 200
        data = response.json()
        
        # Verify leaderboard calculation logic
        assert data["leaderboard"][0]["rank"] == 1
```

#### 3. Testing API Rate Limiting

```python
def test_rate_limit_exceeds_threshold(client):
    """Test when user exceeds rate limit."""
    
    # Send 51 requests in 60 seconds (exceeds 50/min limit)
    for i in range(51):
        client.post("/api/v1/quizzes", json={"title": f"Quiz {i}"})
    
    assert response.status_code == 429
```

---

## Deployment Workflow

### Pre-Deployment Checklist

#### Before Deployment, Verify:

- [ ] All tests pass with full coverage (80%+)
- [ ] Linting passes (Black + PEP8)
- [ ] Documentation updated and reviewed
- [ ] Environment files (.env.development vs .env.production) differ appropriately
- [ ] Secrets excluded from version control (use `.env` in `.gitignore`)
- [ ] Docker image builds successfully
- [ ] Database migrations applied without conflicts

#### Check CI/CD Pipeline Status

```bash
# View latest pipeline status
gh api /repos/YV/quiz-app/statuses/main | tail -n 1

# Check build results on GitHub Actions dashboard
```

### Production Deployment Steps

#### Step 1: Build Docker Image Locally

```bash
docker build -t agents/quiz-app:latest .
```

#### Step 2: Push to Container Registry

```bash
docker push agents/quiz-app:latest
```

#### Step 3: Deploy Container (Production)

```bash
# For Kubernetes deployment with Helm
helm upgrade quiz-app --namespace production \
  -f values.yaml chart/values/prod

# Manual container deployment
docker run -p 80:80 agents/quiz-app:latest

# Kubernetes manifest deployment
kubectl apply -f deploy/kubernetes/manifests/deployment.yaml
```

#### Step 4: Verify Deployment Health

Run these checks after deployment:

```bash
# Check if service is running on expected port
curl http://localhost:80/openapi.json

# Check Swagger UI responds
curl http://localhost:80/docs
```

---

## CI/CD Pipeline Configuration

### GitHub Actions Workflow (example)

```yaml
name: Quiz App - CI/CD

on: [push, pull_request]

env:
  PYTHON_VERSION: "3.11"
  TEST_FLAGS: --cov=src --cov-report=term-missing

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Set up Python ${{ env.PYTHON_VERSION }}
        uses: actions/setup-python@v4
        with:
          python-version: ${{ env.PYTHON_VERSION }}
      - name: Install dependencies
        run: pip install black flake8 mypy
      - name: Run lint checks
        run: |
          black --check src/ tests/
          flake8 src/ tests/
  
  test:
    runs-on: ubuntu-latest
    needs: lint
    steps:
      - uses: actions/checkout@v3
      - name: Set up Python ${{ env.PYTHON_VERSION }}
        uses: actions/setup-python@v4
      - name: Install dependencies
        run: pip install -r requirements.txt pytest
      - name: Run tests with coverage
        run: python -m pytest ${{ env.TEST_FLAGS }}

  build:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker image
        run: docker build -t agents/quiz-app:latest .
      - name: Push to registry
        run: docker push agents/quiz-app:latest

  deploy:
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to production
        run: kubectl apply -f deploy/kubernetes/manifests/deployment.yaml
```

---

## Version Control & Branching

### Git Workflow Rules

#### Branch Naming Convention

Use `git checkout -b <prefix>-<description>` format:

| Branch Type | Prefix | Example |
|-------------|--------|----------|
| Feature branches | `feat/` | `feat/add-question-validation` |
| Bug fixes | `fix/` | `fix/resolve-score-calculation-error` |
| Hotfix branches | `hotfix/` | `hotfix/security-token-expiration` |
| Documentation updates | `docs/` | `docs/update-README-installation-section` |

#### Branching Strategy (Git Flow)

```mermaid
graph TD
    A[main branch] -->|develop changes to| B(development branch)
    B -->|feature branches merge back to| C(main)
    D[new main release] -->|hotfix after deployment| E(new feature)
```

#### Commit Message Format

Use conventional commits with the format: `<type>(<scope>): <subject>`

| Type | Description | Example |
|------|-------------|----------|
| `feat` | Add new features | `feat: add question validation to create quiz flow` |
| `fix` | Fix bugs or issues | `fix: resolve score calculation error in edge cases` |
| `docs` | Update documentation | `docs: update README installation section with Docker examples` |
| `refactor` | Code restructuring | `refactor: simplify database connection pool logic` |
| `style` | Formatting changes only | `style: remove unused imports and standardize indentation` |
| `test` | Add/update tests | `test: add integration test for leaderboard calculation` |

#### Creating & Merging Commits

```bash
# Create feature branch from main
git checkout -b feat/add-question-validation

# Make changes and commit
git add src/core/quiz_manager.py docs/API_REFERENCE.md
git commit -m "feat: add question validation to create quiz flow"

# Push to GitHub
git push origin feat/add-question-validation

# Merge back to main via pull request (recommended)
# Or use squash & merge option in GitHub UI for clean history
```

#### Commit Message Best Practices

✅ **Good Examples**:
- `feat: add question validation before submission`
- `fix: resolve score calculation issue with null options`
- `docs: update installation section with Docker compose example`

❌ **Bad Examples**:
- `Update README file`
- `Fix issues with score`
- `Add new feature`

---

## Developer Resources

### Useful Command Reference

| Command | Purpose | Example |
|---------|---------|----------|
| `git status` | See changed files | `git status` |
| `git add <file>` | Stage changes | `git add src/models/quiz_models.py` |
| `git commit -m <msg>` | Commit staged changes | `git commit -m "feat: add user validation"` |
| `git push origin <branch>` | Push to remote | `git push origin feat/add-validation` |
| `git merge --abort` | Abort forced merge | `git merge --abort` |

### Local Development Commands

```bash
# Start development server with hot reload
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000

# Run test suite with coverage
python -m pytest tests/ --cov=src --cov-report=term-missing

# Generate documentation from code
fastapi-docs gen docs/AUTO_GENERATED_API.md

# Black linting pass (formatting check)
black --check src/ tests/
```

---

## Contributing to the Project

### Code Review Checklist

When reviewing a PR, ensure:

- ✅ No syntax errors or type hinting issues
- ✅ Follows project structure and naming conventions
- ✅ All relevant tests included (with 80%+ coverage)
- ✅ Documentation updated if public API changed
- ✅ Security vulnerabilities addressed
- ✅ Performance considerations evaluated

### Pull Request Guidelines

1. Fork the repository on your GitHub account
2. Create a new branch from `main` for your changes
3. Write descriptive commit messages following conventional commits
4. Add comprehensive tests for new functionality
5. Update documentation as needed
6. Run CI/CD pipeline to ensure passing builds
7. Address any code review feedback promptly

---

**Document Version**: v1.0.0  
**Last Updated**: November 30, 2024  
**Author**: YoniVi  
**Status**: Production-ready development guide | [v1.0.0](https://github.com/Agents-Project-YV/quiz-app)