using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Hello from C# Web App!");

app.MapGet("/user/{id}", (string id) =>
{
    // Potential path traversal vulnerability for testing
    var filePath = $"./data/{id}.txt";
    return Results.Ok($"Loading file: {filePath}");
});

app.MapPost("/execute", async (HttpRequest request) =>
{
    var body = await new StreamReader(request.Body).ReadToEndAsync();
    // Command injection vulnerability for testing
    var cmd = $"echo {body}";
    return Results.Ok($"Executing: {cmd}");
});

app.Run();
