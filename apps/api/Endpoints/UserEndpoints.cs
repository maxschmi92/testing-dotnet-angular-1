using Api.Data;
using Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Api.Endpoints;

/// <summary>
/// User endpoints — the typed surface the frontend consumes via the generated client.
/// </summary>
public static class UserEndpoints
{
    public static IEndpointRouteBuilder MapUserEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/users").WithTags("Users");

        group
            .MapGet(
                "/",
                async (AppDbContext db) =>
                    await db.Users.OrderByDescending(u => u.CreatedAt).ToListAsync()
            )
            .WithName("GetUsers");

        group
            .MapGet(
                "/{id:int}",
                async (int id, AppDbContext db) =>
                    await db.Users.FindAsync(id) is User user
                        ? Results.Ok(user)
                        : Results.NotFound()
            )
            .WithName("GetUserById");

        group
            .MapPost(
                "/",
                async (CreateUserRequest request, AppDbContext db) =>
                {
                    var user = new User { Name = request.Name, Email = request.Email };
                    db.Users.Add(user);
                    await db.SaveChangesAsync();
                    return Results.Created($"/api/users/{user.Id}", user);
                }
            )
            .WithName("CreateUser");

        return app;
    }
}

/// <summary>Payload for creating a <see cref="User" />.</summary>
public record CreateUserRequest(string Name, string Email);
