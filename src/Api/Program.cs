using System.Text.Json.Serialization;
using Application.Features.Boards.DTOs;
using Application.Features.Boards.Queries.GetBoards;
using Application.Common;
using Application.Features.Tasks.Commands.CreateTask;
using Application.Features.Tasks.Commands.UpdateTaskStatus;
using Application.Features.Tasks.DTOs;
using Application.Features.Tasks.Queries.GetTasksByBoard;
using Domain.Interfaces;
using Infrastructure;
using Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Application.Features.Boards.Commands.CreateBoard;

var builder = WebApplication.CreateBuilder(args);

//CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(
            new JsonStringEnumConverter()
        );
    });


// 1. PostgreSQL DbContext registrieren
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(connectionString));

// 2. Repositories & UnitOfWork registrieren
builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();

// 3. CQRS Handler registrieren
builder.Services.AddScoped<ICommandHandler<CreateTaskCommand, TaskDto>, CreateTaskCommandHandler>();
builder.Services.AddScoped<ICommandHandler<UpdateTaskCommand, TaskDto>, UpdateTaskCommandHandler>();
builder.Services.AddScoped<IQueryHandler<GetTasksByBoardQuery, IEnumerable<TaskDto>>, GetTasksByBoardQueryHandler>();

builder.Services.AddScoped<IQueryHandler<GetBoardsQuery, IEnumerable<BoardDto>>, GetBoardsQueryHandler>();
builder.Services.AddScoped<ICommandHandler<CreateBoardCommand, BoardDto>, CreateBoardCommandHandler>();


builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
app.UseCors("AllowAngular");
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseAuthorization();
app.MapControllers();

app.Run();