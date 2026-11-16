using Application.Common;
using Application.Features.Boards.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Features.Boards.Commands.CreateBoard;

public class CreateBoardCommandHandler : ICommandHandler<CreateBoardCommand, BoardDto>
{
    private readonly IRepository<Board> _boardRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateBoardCommandHandler(IRepository<Board> boardRepository, IUnitOfWork unitOfWork)
    {
        _boardRepository = boardRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<BoardDto> HandleAsync(CreateBoardCommand command, CancellationToken cancellationToken = default)
    {
        var board = new Board(
            command.Title,
            command.ProjectId
        );

        await _boardRepository.AddAsync(board);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return new BoardDto(
            board.Id,
            board.Name
        );

    }
}