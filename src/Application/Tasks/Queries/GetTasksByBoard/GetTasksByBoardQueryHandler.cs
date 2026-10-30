using Application.Common;
using Application.Tasks.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Tasks.Queries.GetTasksByBoard;

public class GetTasksByBoardQueryHandler : IQueryHandler<GetTasksByBoardQuery, IEnumerable<TaskDto>>
{
    private readonly IRepository<DevTask> _taskRepository;

    public GetTasksByBoardQueryHandler(IRepository<DevTask> taskRepository)
    {
        _taskRepository = taskRepository;
    }

    public async Task<IEnumerable<TaskDto>> HandleAsync(GetTasksByBoardQuery query, CancellationToken cancellationToken = default)
    {
        // Alle Tasks laden und nach BoardId filtern
        var tasks = await _taskRepository.GetAllAsync();
        
        return tasks
            .Where(t => t.BoardId == query.BoardId)
            .Select(task => new TaskDto(
                task.Id,
                task.Title,
                task.Description,
                task.Status.ToString(),
                task.Priority.ToString(),
                task.BoardId,
                task.CreatedAt
            ));
    }
}