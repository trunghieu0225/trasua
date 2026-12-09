using System.Collections.Concurrent;
using System.Text.Json;

namespace TeaJoy.Api.Realtime;

public class SseHub
{
    private readonly ConcurrentDictionary<Guid, HttpResponse> _clients = new();
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public int ClientCount => _clients.Count;

    public async Task SubscribeAsync(HttpContext context)
    {
        var response = context.Response;
        response.Headers.ContentType = "text/event-stream; charset=utf-8";
        response.Headers.CacheControl = "no-cache, no-transform";
        response.Headers.Connection = "keep-alive";
        response.Headers["X-Accel-Buffering"] = "no";

        var clientId = Guid.NewGuid();
        _clients.TryAdd(clientId, response);

        try
        {
            await SendEventAsync(response, "connected", new
            {
                status = "ok",
                timestamp = DateTime.UtcNow.ToString("O")
            });

            while (!context.RequestAborted.IsCancellationRequested)
            {
                await Task.Delay(TimeSpan.FromSeconds(25), context.RequestAborted);
                await response.WriteAsync(": ping\n\n", context.RequestAborted);
                await response.Body.FlushAsync(context.RequestAborted);
            }
        }
        catch (OperationCanceledException)
        {
            // Client disconnected normally
        }
        finally
        {
            _clients.TryRemove(clientId, out _);
        }
    }

    public async Task BroadcastAsync(string eventName, object payload)
    {
        var dataJson = JsonSerializer.Serialize(payload, JsonOptions);
        var message = $"event: {eventName}\ndata: {dataJson}\n\n";

        foreach (var (clientId, clientRes) in _clients)
        {
            try
            {
                await clientRes.WriteAsync(message);
                await clientRes.Body.FlushAsync();
            }
            catch
            {
                _clients.TryRemove(clientId, out _);
            }
        }
    }

    private static async Task SendEventAsync(HttpResponse response, string eventName, object payload)
    {
        var dataJson = JsonSerializer.Serialize(payload, JsonOptions);
        await response.WriteAsync($"event: {eventName}\ndata: {dataJson}\n\n");
        await response.Body.FlushAsync();
    }
}
