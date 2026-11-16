namespace Application.Features.Boards.Commands.CreateBoard;

public record CreateBoardCommand(
    string Title,
    Guid ProjectId
);
