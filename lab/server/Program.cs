using Microsoft.AspNetCore.Antiforgery;
using System.Collections.Concurrent;
var b = WebApplication.CreateBuilder(args);
b.Services.AddAntiforgery(o => o.HeaderName = "X-CSRF");
var app = b.Build();
app.UseDefaultFiles();
app.UseStaticFiles();
var sessions = new ConcurrentDictionary<string,string>();
string Id(HttpContext c) => c.Request.Cookies["sid"] ?? "";
app.MapGet("/token",(HttpContext c, IAntiforgery a) => Results.Text(a.GetAndStoreTokens(c).RequestToken!));
app.MapPost("/session/{who}", async (string who,HttpContext c,IAntiforgery a) => {
 if (!await a.IsRequestValidAsync(c)) return Results.BadRequest();
 if (who is not ("alice" or "bob" or "out")) return Results.BadRequest();
 sessions.TryRemove(Id(c),out _);
 c.Response.Cookies.Delete("sid");
 if(who!="out"){
 var key=Guid.NewGuid().ToString("N");
 sessions[key]=who;
 c.Response.Cookies.Append("sid",key,new CookieOptions{HttpOnly=true,SameSite=SameSiteMode.Strict});
 }
 return Results.NoContent();
});
int cancelled=0;
app.MapGet("/cancelled",()=>Volatile.Read(ref cancelled));
app.MapGet("/data/{tenant}",async (string tenant,HttpContext c)=>{
 c.Response.Headers.CacheControl="no-store";
 if(!sessions.TryGetValue(Id(c),out var user))return Results.Unauthorized();
 if(tenant!="a" && !(tenant=="b" && user=="alice"))return Results.StatusCode(403);
 if(c.Request.Query.ContainsKey("slow")){
 try{await Task.Delay(5000,c.RequestAborted);}
 catch(OperationCanceledException){Interlocked.Increment(ref cancelled);return Results.StatusCode(499);}
 }
 return Results.Ok(new {label=user+"-"+tenant});
});
app.Run();
