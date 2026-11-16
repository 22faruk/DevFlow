using TaskPriority = Domain.Entities.TaskPriority;

namespace Application.Features.Tasks.Commands.CreateTask;

public record CreateTaskCommand(
    string Title,
    string Description,
    TaskPriority Priority,
    Guid BoardId
);