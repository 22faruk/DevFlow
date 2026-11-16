using Application.Common;
using Application.Features.Tasks.Commands.CreateTask;
using Application.Features.Tasks.Commands.UpdateTaskStatus;
using Application.Features.Tasks.DTOs;
using Application.Features.Tasks.Queries.GetTasksByBoard;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly ICommandHandler<CreateTaskCommand, TaskDto> _createTaskHandler;
    private readonly ICommandHandler<UpdateTaskCommand, TaskDto> _updateTaskHandler;
    private readonly IQueryHandler<GetTasksByBoardQuery, IEnumerable<TaskDto>> _getTasksByBoardHandler;

    public TasksController(
        ICommandHandler<CreateTaskCommand, TaskDto> createTaskHandler,
        ICommandHandler<UpdateTaskCommand, TaskDto> updateTaskHandler,
        IQueryHandler<GetTasksByBoardQuery, IEnumerable<TaskDto>> getTasksByBoardHandler)
    {
        _createTaskHandler = createTaskHandler;
        _updateTaskHandler = updateTaskHandler;
        _getTasksByBoardHandler = getTasksByBoardHandler;
    }

    /// <summary>
    /// Erstellt einen neuen Task
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<TaskDto>> CreateTask(
        [FromBody] CreateTaskCommand command, 
        CancellationToken cancellationToken)
    {
        var result = await _createTaskHandler.HandleAsync(command, cancellationToken);
        
        // Gibt HTTP 201 Created mit dem generierten TaskDto zurück
        return CreatedAtAction(nameof(GetTasksByBoard), new { boardId = result.BoardId }, result);
    }

    /// <summary>
    /// Holt alle Tasks für ein bestimmtes Board
    /// </summary>
    [HttpGet("board/{boardId:guid}")]
    public async Task<ActionResult<IEnumerable<TaskDto>>> GetTasksByBoard(
        Guid boardId, 
        CancellationToken cancellationToken)
    {
        var query = new GetTasksByBoardQuery(boardId);
        var result = await _getTasksByBoardHandler.HandleAsync(query, cancellationToken);
        
        return Ok(result);
    }

    [HttpPost("status")]
    public async Task<ActionResult<TaskDto>> ChangeStatus([FromBody]UpdateTaskCommand command, CancellationToken cancellationToken)
    {
        try
        {
           var result = await _updateTaskHandler.HandleAsync(command, cancellationToken);
           return Ok(result); 
        }
        catch (Exception e)
        {
            return NotFound(e.Message);
        }
    }
}