using System.Diagnostics;
using Application.Common;
using Application.Features.Tasks.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Features.Tasks.Commands.UpdateTaskStatus;

public class UpdateTaskCommandHandler : ICommandHandler<UpdateTaskCommand, TaskDto>
{
    private readonly IRepository<DevTask> _taskRepository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateTaskCommandHandler(IRepository<DevTask> taskRepository, IUnitOfWork unitOfWork)
    {
        _taskRepository = taskRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<TaskDto> HandleAsync(UpdateTaskCommand command, CancellationToken cancellationToken = default)
    {
        var task = await _taskRepository.GetByIdAsync(command.Id);
        if(task is null) throw new Exception($"Task with ID {command.Id} was not found.");
        Console.WriteLine($"New status: {command.NewStatus}");
        task.UpdateStatus(command.NewStatus);

        _taskRepository.Update(task);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return new TaskDto(
            task.Id,
            task.Title,
            task.Description,
            task.Status,
            task.Priority,
            task.BoardId,
            task.CreatedAt
        );
    }
}