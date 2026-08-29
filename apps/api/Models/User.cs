namespace Api.Models;

/// <summary>
/// Application user. The first real domain entity, replacing the sample TodoItem.
/// </summary>
public class User
{
    public int Id { get; set; }

    public required string Name { get; set; }

    public required string Email { get; set; }

    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}
