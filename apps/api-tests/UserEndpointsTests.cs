using System.Net;
using System.Net.Http.Json;
using Api.Models;

namespace Api.Tests;

/// <summary>
/// Integration tests over the real HTTP pipeline (WebApplicationFactory) with an
/// in-memory database. Exercises the health check and the User endpoints.
/// </summary>
public class UserEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private readonly HttpClient _client = factory.CreateClient();

    [Fact]
    public async Task Health_ReturnsHealthy()
    {
        var response = await _client.GetAsync("/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("Healthy", await response.Content.ReadAsStringAsync());
    }

    [Fact]
    public async Task PostThenGet_RoundTripsTheUser()
    {
        var create = await _client.PostAsJsonAsync(
            "/api/users",
            new { name = "Ada Lovelace", email = "ada@example.com" }
        );
        Assert.Equal(HttpStatusCode.Created, create.StatusCode);

        var created = await create.Content.ReadFromJsonAsync<User>();
        Assert.NotNull(created);
        Assert.Equal("Ada Lovelace", created!.Name);
        Assert.Equal("ada@example.com", created.Email);

        var users = await _client.GetFromJsonAsync<List<User>>("/api/users");
        Assert.NotNull(users);
        Assert.Contains(users!, u => u.Email == "ada@example.com");
    }
}
