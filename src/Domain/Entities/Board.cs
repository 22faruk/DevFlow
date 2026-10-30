namespace Domain.Entities;

public class Board
{
    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public Guid ProjectId { get; private set; }
    
    private readonly List<DevTask> _tasks = new();
    public IReadOnlyCollection<DevTask> Tasks => _tasks.AsReadOnly();

    private Board() { }

    public Board(string name, Guid projectId)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Board name cannot be empty.", nameof(name));

        Id = Guid.NewGuid();
        Name = name;
        ProjectId = projectId;
    }

    public void AddTask(DevTask task)
    {
        _tasks.Add(task);
    }
}