# Quiz App

A Python-based quiz application designed to facilitate interactive learning and assessment through engaging questions and immediate feedback.

## Table of Contents

- [Project Overview](#project-overview)
- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Structure](#structure)
- [Developing](#developing)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

The Quiz App is a Python application that enables users to create, manage, and take quizzes. It features:

### Features

- ✅ Multi-language question support (English, Dutch, etc.)
- ✅ Various question types (Multiple choice, True/False, Short answer)
- ✅ Real-time score tracking
- ✅ Configurable time limits per question
- ✅ Leaderboard functionality for competitive play
- ✅ Custom quiz generation algorithms
- ✅ Export results to various formats (JSON, CSV, Excel)

### Key Highlights

This application is built using Python's robust ecosystem with emphasis on:

- **Clean Code Principles**: Modular architecture with separation of concerns
- **Scalability**: Designed to handle increasing question volumes
- **Flexibility**: Configurable scoring and display logic
- **User-Friendly**: Intuitive interface for both admins and users

### Technologies Used

| Technology | Purpose | Version |
|------------|---------|---------|
| Python 3.x | Core language implementation | Latest stable |
| FastAPI | Web framework for API endpoints | >= 0.98.0 |
| SQLite | Persistent question storage | Built-in |
| Pandas | Data analysis and export | >= 2.0.0 |

### Roadmap

The following milestones are planned:

1. 📅 Q4 2024 - Core functionality stability
2. 📅 Q1 2025 - Multi-language interface expansion
3. 📅 Q2 2025 - Advanced analytics dashboard

## Installation

### Prerequisites

Before installing the application, ensure the following are installed on your system:

- Python 3.7 or later
- Virtual environment support
- Required dependencies (listed below)

### Setup Steps

Follow these steps to set up the Quiz App locally:

#### Step 1: Clone the Repository

```bash
git clone https://github.com/Agents-Project-YV/quiz-app.git
cd quiz-app
```

#### Step 2: Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
```

#### Step 3: Install Dependencies

Install the required packages using pip:

```bash
pip install -r requirements.txt
```

### Requirements

The following dependencies are needed for the application to run:

| Package | Description | Version |
|---------|-------------|---------|
| `fastapi` | Web API framework | >= 0.98.0 |
| `uvicorn` | ASGI server | >= 0.22.0 |
| `pydantic` | Data validation | >= 2.0.0 |
| `sqlalchemy` | Database ORM | >= 2.0.0 |
| `pandas` | Data manipulation | >= 2.0.0 |
| `python-magic` | File type detection | >= 1.4.0 |

### Virtual Environment Configuration

If you're experiencing issues with virtual environments:

```bash
# For Linux/macOS
python -m venv venv
source venv/bin/activate

# For Windows
python -m venv venv
venv\Scripts\activate
```

#### Alternative: Anaconda Setup

For users without Python package managers:

```bash
conda create -n quiz-env python=3.9 fastapi pandas sqlalchemy
conda activate quiz-env
pip install -r requirements.txt
```

### Docker Deployment

Quick deployment using Docker containers:

```bash
docker pull agents/quiz-app:latest
docker run -p 8000:8000 agents/quiz-app:latest
```

#### Running Locally with Docker Compose

```bash
# Build the image
docker build -t quiz-app .

# Run container with necessary volumes
docker run -p 8000:8000 -v $(pwd)/questions:/app/questions quiz-app
```

### Testing Environment Setup

For development and testing purposes:

#### Prerequisites for Testing

Install test-specific requirements:

```bash
pip install -r tests_requirements.txt
```

#### Running Tests

Run the comprehensive test suite:

```bash
python -m pytest tests/
```

To run individual test files:

```bash
python -m pytest tests/test_quizz_manager.py -v
```

## Usage

### Quick Start

Get started with the application in minimal steps:

#### 1. Launching the Application

Execute the main script from the project root:

```bash
python main.py
```

This will start the development server on port 8000:

- **HTTP API**: http://localhost:8000/docs (Swagger UI)
- **OpenAPI**: http://localhost:8000/openapi.json

#### 2. Creating a Quiz

Use the FastAPI endpoints to create quizzes programmatically:

```python
import requests

# Create quiz with predefined questions
response = requests.post('http://localhost:8000/api/quizzes/', json={
    "title": "Python Basics Quiz",
    "description": "Introduction to Python fundamentals",
    "questions": [
        {
            "question_text": "What is the correct way to print in Python?",
            "options": [{"text": print(\"Hello\")}, {"text": print('Hello')}],
            "answer_index": 0,
            "explanation": "print() uses parentheses for arguments."
        }
    ]
})

print(response.json())
```

#### 3. Taking a Quiz

Simulate user interaction with quiz endpoints:

```python
import requests

# Submit answers
response = requests.post('http://localhost:8000/api/quizzes/my-quiz/score', json={
    "answers": [0, 1, 2]  # Option indices
})
print(response.json())  # Returns score and feedback
```

#### 4. Leaderboard Operations

Access leaderboard data through dedicated endpoints:

```python
import requests

# Fetch current leaderboard
leaderboard = requests.get('http://localhost:8000/api/leaderboard')
print(leaderboard.json())
```

### Configuration

The application configuration uses environment variables and config files.

#### Environment Variables

Set these environment variables to customize behavior:

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `APP_NAME` | Application display name | Quiz App |
| `DEBUG` | Enable debug mode for development | False |
| `SECRET_KEY` | Secret key for authentication | (auto-generated) |
| `DATABASE_URL` | SQLite database connection string | sqlite:///./quiz.db |

#### Configuration Files

Configure application settings through config files:

```python
from fastapi import FastAPI
from pydantic_settings import BaseSettings

settings = BaseSettings()
app = FastAPI(settings=settings)
```

#### Environment Setup Examples

**Development (.env.development)**

```bash
APP_NAME=Quiz App Dev
DEBUG=True
SECRET_KEY=dev-secret-key-123456
DATABASE_URL=sqlite:///./dev_quiz.db
```

**Production (.env.production)**

```bash
APP_NAME=Quiz Pro Production
DEBUG=False
SECRET_KEY=production-security-key-098765
DATABASE_URL=postgresql://user:pass@localhost:5432/quiz_db
```

### API Documentation

The FastAPI application provides interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI Spec**: http://localhost:8000/openapi.json

Explore all available endpoints and see them in action with the interactive playground.

## Structure

```
quiz-app/
├── README.md                    # Project documentation (this file)
├── docs/
│   └── API_REFERENCE.md        # Detailed API documentation
├── src/
│   ├── __init__.py             # Package initialization
│   ├── main.py                 # Application entry point
│   ├── models/
│   │   └── quiz_models.py      # Pydantic model definitions
│   ├── core/
│   │   └── config.py           # Core configuration management
│   ├── api/
│   │   ├── routes.py            # API route handlers
│   │   └── dependencies.py       # FastAPI dependency injection
│   └── utils/
│       ├── quiz_generators.py   # Quiz generation utilities
│       └── score_calculators.py # Scoring logic
├── tests/
│   ├── test_quizz_manager.py    # Manager unit tests
│   └── test_api_endpoints.py    # API endpoint tests
├── requirements.txt             # Core dependencies
└── README.md                    # This file
```

### Directory Purpose Breakdown

#### `/docs/`

Contains comprehensive documentation for developers and users:

- **API_REFERENCE.md**: Detailed FastAPI endpoint documentation
- **USER_GUIDE.md**: User manual for quiz creators and takers
- **DEPLOYMENT.md**: Deployment instructions for different environments

#### `/src/main.py`

The entry point that initializes FastAPI app, registers routes, and sets up dependencies:

```python
from fastapi import FastAPI
from src.api.routes import quizzes, users, leaderboard

app = FastAPI(
    title="Quiz App",
    description="Python-powered quiz creation and management platform"
)

app.include_router(quizzes.router)
app.include_router(users.router)
app.include_router(leaderboard.router)
```

#### `/src/models/quiz_models.py`

Defines data structures using Pydantic for validation:

```python
from pydantic import BaseModel, Field

class Question(BaseModel):
    question_text: str = Field(..., min_length=5, max_length=500)
    options: list[str] = Field(..., min_items=2, max_items=5)
    answer_index: int = Field(ge=0, le=len(options)-1)
    explanation: str

class QuizCreate(BaseModel):
    title: str
    description: str | None = None
    questions: list[Question]
    time_limit: int | None = None
```

#### `/src/core/config.py`

Manages application-wide configuration:

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Quiz App"
    debug_mode: bool = False
    secret_key: str
    database_url: str

settings = Settings()
```

#### `/src/api/routes.py`

Handles incoming HTTP requests and manages routing:

```python
from fastapi import APIRouter

router = APIRouter(prefix="/api", tags=["Quiz Management"])

@router.get("/quizzes/{quiz_id}/score")
async def get_quiz_score(quiz_id: str):
    return await quiz_service.get_score(quiz_id)
```

#### `/src/utils/`

Utility functions and helper modules:

**`quiz_generators.py`**: Generate quizzes with difficulty levels

**`score_calculators.py`**: Compute scores with configurable weighting

## Developing

### Development Guidelines

Follow these principles when contributing to the project:

#### Code Style

1. **PEP 8 Compliance**: All code must follow Python PEP 8 style guide
2. **Type Hinting**: Use type hints for all function parameters and return values
3. **Docstrings**: Document public functions with docstrings

```python
def calculate_score(answer_key: list[int]) -> float:
    """Calculate score from answer key.
    
    Args:
        answer_key: List of correct answer indices
        
    Returns:
        Score as percentage (0-100)
    """
    # Implementation here
    return sum(...) / len(...)
```

4. **Imports**: Keep imports organized and alphabetical where possible
5. **Namespaces**: Follow Python naming conventions

#### File Organization

When adding new files or modifying existing ones:

1. Create in appropriate module directory
2. Add tests immediately after implementation
3. Update documentation when public APIs change
4. Use commit messages from conventional commits

### Testing Strategy

#### Writing Tests

Test each component thoroughly:

```python
import pytest
from src.models.quiz_models import Question, QuizCreate

def test_question_validation():
    question = Question(
        question_text="What is 2+2?",
        options=["4", "3", "5"],
        answer_index=0,
        explanation="Simple math problem"
    )
    
    assert question.question_text == "What is 2+2?"
    assert len(question.options) == 3

def test_quiz_creation():
    quiz_data = QuizCreate(
        title="Test Quiz",
        description="Test description",
        questions=[
            Question(question_text="Q1", options=["a", "b"], answer_index=0, explanation=""),
            Question(question_text="Q2", options=["x", "y"], answer_index=1, explanation="")
        ]
    )
    
    assert len(quiz_data.questions) == 2
```

#### Running Tests

Run the complete test suite:

```bash
# Run all tests
python -m pytest tests/ -v --tb=short

# Run specific module
python -m pytest tests/test_quizz_manager.py -v

# With coverage reporting
python -m pytest tests/ --cov=src --cov-report=term-missing
```

### Branching Strategy

Use conventional commits for version control:

| Commit Type | Format | Description Example |
|-------------|--------|---------------------|
| Feature | `feat:` | `feat: add question validation` |
| Bugfix | `fix:` | `fix: resolve score calculation error` |
| Breaking | `!` | `!: change quiz creation API` |
| Docs | `docs:` | `docs: update README installation section` |

#### Branch Creation Workflow

```bash
# Create feature branch
git checkout -b feat/add-question-validation

# Commit changes
git commit -m "feat: add question validation to create quiz flow"

# Push to GitHub
git push origin feat/add-question-validation
```

## Contributing

We welcome contributions! Here's how you can help:

### How to Contribute

#### Reporting Issues

When reporting issues, provide as much detail as possible:

1. Describe the bug or feature request clearly
2. Include steps to reproduce (if applicable)
3. Attach error logs if available
4. Provide expected vs actual behavior comparison

#### Pull Request Guidelines

Follow these guidelines when submitting PRs:

1. **Fork the Repository**: Create a copy of our repo on your GitHub account
2. **Create Feature Branch**: Work from `main` branch, not master
3. **Write Commit Messages**: Use conventional commits
4. **Update Documentation**: Ensure docs reflect changes
5. **Document Breaking Changes**: Clearly indicate if API changed
6. **Add Tests**: Include comprehensive test coverage for new features

#### Code Review Process

1. PR must pass all CI checks before merging
2. Minimum 2 code review approvals required
3. Merge with appropriate merge strategy (merge commit or rebase)
4. Update changelog automatically via GitHub Actions

### Contributor Agreement

By contributing, you agree to:

- Maintain the project's quality standards
- Respect other contributors' work
- Adhere to our Community Guidelines
- Not claim sole ownership of contributions

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### MIT License Text

```
Copyright (c) 2024 Quiz App Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

**Thank you for contributing to the Quiz App! 🎉**