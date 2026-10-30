namespace Application.Tasks.DTOs;

public record TaskDto(
    Guid Id,
    string Title,
    string Description,
    string Status,
    string Priority,
    Guid BoardId,
    DateTime CreatedAt
);