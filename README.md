# DevFlow 🚀

> A full-stack, Kanban-based task management web application designed for developer teams.

DevFlow is a lightweight project management tool inspired by Jira and Trello. Built with modern full-stack architectural principles, it showcases Clean Architecture, CQRS pattern, and containerized deployment.

---

## 🛠️ Tech Stack & Architecture

### **Backend**
* **Framework:** C# / .NET 8 Web API
* **Architecture:** Clean Architecture (Onion/Hexagonal)
* **Patterns:** CQRS (via MediatR), Repository Pattern
* **Database & ORM:** Entity Framework Core (SQL Server / PostgreSQL)
* **Testing:** xUnit, Moq, FluentAssertions

### **Frontend**
* **Framework:** React / Angular SPA
* **State & Architecture:** MVVM concept / Redux / Reactive State
* **UI & Styling:** Tailwind CSS / Angular Material

### **DevOps & Infrastructure**
* **Containerization:** Docker & Docker Compose
* **CI/CD:** GitHub Actions (Build, Test, Lint)

---

## 📁 Project Structure

```text
devflow/
├── src/
│   ├── Core/
│   │   ├── DevFlow.Domain/         # Enterprise logic & Domain entities
│   │   └── DevFlow.Application/    # Use cases, CQRS Commands/Queries, DTOs
│   ├── Infrastructure/
│   │   └── DevFlow.Infrastructure/ # Persistence (EF Core), External Services
│   └── Presentation/
│       ├── DevFlow.Api/            # ASP.NET Core REST API
│       └── devflow-client/         # Frontend SPA (React / Angular)
├── tests/
│   ├── DevFlow.Domain.Tests/
│   ├── DevFlow.Application.Tests/
│   └── DevFlow.Api.Tests/
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### **Prerequisites**
* [.NET 8 SDK](https://dotnet.microsoft.com/download)
* [Node.js](https://nodejs.org/) (v18 or higher)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Optional, for containerization)

### **Local Setup**

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/devflow.git
   cd devflow
   ```

2. **Backend Setup:**
   ```bash
   cd src/Presentation/DevFlow.Api
   dotnet restore
   dotnet run
   ```

3. **Frontend Setup:**
   ```bash
   cd src/Presentation/devflow-client
   npm install
   npm run dev
   ```

---

## 🗺️ Roadmap & Phases

- [ ] **Phase 1:** Solution & Clean Architecture initial setup
- [ ] **Phase 2:** Domain Layer models (`Project`, `Board`, `DevTask`)
- [ ] **Phase 3:** Application Layer CQRS implementation (MediatR)
- [ ] **Phase 4:** Infrastructure Layer & EF Core Database Migrations
- [ ] **Phase 5:** RESTful API Endpoints & Swagger Documentation
- [ ] **Phase 6:** Frontend SPA Integration (Kanban Board UI, Drag-and-Drop)
- [ ] **Phase 7:** Dockerization & CI/CD Pipeline

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.