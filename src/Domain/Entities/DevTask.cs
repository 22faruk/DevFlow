namespace Domain.Entities;

public enum TaskStatus
{
    Todo = 0,
    InProgress = 1,
    InReview = 2,
    Done = 3
}

public enum TaskPriority
{
    Low,
    Medium,
    High,
    Critical
}

public class DevTask
{
    public Guid Id { get; private set; }
    public string Title { get; private set; } = string.Empty;
    public string Description { get; private set; } = string.Empty;
    public TaskStatus Status { get; private set; }
    public TaskPriority Priority { get; private set; }
    public Guid BoardId { get; private set; }
    public DateTime CreatedAt { get; private set; }

    // Konstruktor für EF Core
    private DevTask() { }

    public DevTask(string title, string description, TaskPriority priority, Guid boardId)
    {
        if (string.IsNullOrWhiteSpace(title))
            throw new ArgumentException("Title cannot be empty.", nameof(title));

        Id = Guid.NewGuid();
        Title = title;
        Description = description;
        Priority = priority;
        Status = TaskStatus.Todo;
        BoardId = boardId;
        CreatedAt = DateTime.UtcNow;
    }

    public void UpdateStatus(TaskStatus newStatus)
    {
        Status = newStatus;
    }
}