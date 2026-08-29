using Api.Models;

namespace Api.Tests;

/// <summary>
/// Plain unit test (no DB) — a representative smoke test for the domain model.
/// </summary>
public class UserTests
{
    [Fact]
    public void NewUser_CapturesNameAndEmail()
    {
        var user = new User { Name = "Ada Lovelace", Email = "ada@example.com" };

        Assert.Equal("Ada Lovelace", user.Name);
        Assert.Equal("ada@example.com", user.Email);
    }
}
