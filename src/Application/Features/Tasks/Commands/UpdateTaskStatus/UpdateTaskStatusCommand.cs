using TaskStatus = Domain.Entities.TaskStatus;

namespace Application.Features.Tasks.Commands.UpdateTaskStatus;

public record UpdateTaskCommand(
    Guid Id,
    TaskStatus NewStatus
);