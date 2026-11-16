using Application.Features.Boards.DTOs;
using Application.Features.Boards.Queries.GetBoards;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BoardsController : ControllerBase
{
    private readonly IQueryHandler<GetBoardsQuery, IEnumerable<BoardDto>> _getBoardsHandler;

    public BoardsController(
        IQueryHandler<GetBoardsQuery, IEnumerable<BoardDto>> getBoardsHandler
    )
    {
        _getBoardsHandler = getBoardsHandler;
    }

    /// <summary>
    /// Gets all Boards
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<BoardDto>>> GetBoards(
        CancellationToken cancellationToken)
    {
        var result = await _getBoardsHandler.HandleAsync(new GetBoardsQuery(), cancellationToken);
        
        // HTTP 200
        return Ok(result);
    }

    
}