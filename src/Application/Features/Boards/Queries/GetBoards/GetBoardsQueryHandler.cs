using Application.Common;
using Application.Features.Boards.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Features.Boards.Queries.GetBoards;

public class GetBoardsQueryHandler : IQueryHandler<GetBoardsQuery, IEnumerable<BoardDto>>
{
    private readonly IRepository<Board> _boardRepository;

    public GetBoardsQueryHandler(IRepository<Board> boardRepository)
    {
        _boardRepository = boardRepository;
    }

    public async Task<IEnumerable<BoardDto>> HandleAsync(GetBoardsQuery query, CancellationToken cancellationToken = default)
    {
        // Alle Tasks laden und nach BoardId filtern
        var boards = await _boardRepository.GetAllAsync();
        
        return boards
            .Select(board => new BoardDto(
                board.Id,
                board.Name
            ));
    }
}