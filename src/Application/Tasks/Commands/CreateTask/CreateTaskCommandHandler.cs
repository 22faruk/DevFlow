using Application.Common;
using Application.Tasks.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Tasks.Commands.CreateTask;

public class CreateTaskCommandHandler : ICommandHandler<CreateTaskCommand, TaskDto>
{
    private readonly IRepository<DevTask> _taskRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateTaskCommandHandler(IRepository<DevTask> taskRepository, IUnitOfWork unitOfWork)
    {
        _taskRepository = taskRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<TaskDto> HandleAsync(CreateTaskCommand command, CancellationToken cancellationToken = default)
    {
        var task = new DevTask(
            command.Title,
            command.Description,
            command.Priority,
            command.BoardId
        );

        await _taskRepository.AddAsync(task);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return new TaskDto(
            task.Id,
            task.Title,
            task.Description,
            task.Status.ToString(),
            task.Priority.ToString(),
            task.BoardId,
            task.CreatedAt
        );
    }
}