namespace Application.Common;

// Für Befehle (Commands), die den Zustand ändern
public interface ICommandHandler<in TCommand, TResult>
{
    Task<TResult> HandleAsync(TCommand command, CancellationToken cancellationToken = default);
}