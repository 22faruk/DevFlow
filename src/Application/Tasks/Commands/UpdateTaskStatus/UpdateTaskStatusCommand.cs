using TaskStatus = Domain.Entities.TaskStatus;

namespace Application.Tasks.Commands.UpdateTaskStatus;

public record UpdateTaskCommand(
    Guid Id,
    TaskStatus NewStatus
);