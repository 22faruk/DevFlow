using Domain.Entities;
using TaskStatus = Domain.Entities.TaskStatus;

namespace Application.Features.Tasks.DTOs;

public record TaskDto(
    Guid Id,
    string Title,
    string Description,
    TaskStatus Status,
    TaskPriority Priority,
    Guid BoardId,
    DateTime CreatedAt
);