# CORS Configuration Guide

## What is CORS?

CORS (Cross-Origin Resource Sharing) is a security feature that prevents unauthorized cross-domain requests. When your frontend and backend run on different ports/domains, the browser blocks requests unless the backend explicitly allows them.

## Your Current Setup

- **Frontend**: `http://localhost:4200`
- **Backend**: `http://localhost:5041`
- **Issue**: Backend either doesn't have CORS enabled or is redirecting on preflight requests

## Solution 1: Development Proxy (Currently Implemented) ✅

The proxy intercepts all `/api/*` requests and forwards them to your backend server. This bypasses CORS during development.

### How it works:
1. Frontend requests: `http://localhost:4200/api/auth/register`
2. Proxy intercepts and converts to: `http://localhost:5041/api/auth/register`
3. Backend response comes back through proxy
4. No CORS error because both go through same origin

### Activation:
```bash
npm start
# or
ng serve
```

The `proxy.conf.json` file is automatically loaded by Angular CLI.

## Solution 2: Backend CORS Configuration (For Production)

Your backend MUST configure CORS properly. Here's what it needs:

### For ASP.NET Core Backend:

```csharp
// In Startup.cs or Program.cs
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", builder =>
    {
        builder.AllowAnyOrigin()  // or specify: .WithOrigins("http://localhost:4200")
               .AllowAnyMethod()
               .AllowAnyHeader()
               .AllowCredentials(); // if using cookies/auth
    });
});

// In Configure method or after app.UseRouting()
app.UseCors("AllowFrontend");
```

### Critical: Don't Redirect on Preflight Requests

The error message says: *"Redirect is not allowed for a preflight request"*

This means your backend is probably:
1. Redirecting HTTP to HTTPS
2. Redirecting to a different domain
3. Has misconfigured middleware order

**Fix**: Ensure CORS middleware runs BEFORE any redirect middleware:

```csharp
app.UseCors("AllowFrontend");  // Must come first!
app.UseHttpsRedirection();     // After CORS
app.UseAuthentication();
app.UseAuthorization();
```

## Solution 3: HTTPS Configuration

If your backend requires HTTPS, update the proxy.conf.json:

```json
{
  "/api": {
    "target": "https://localhost:7041",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

Note: `"secure": false` allows self-signed certificates during development.

## Testing the Fix

### Step 1: Ensure Backend is Running
```bash
# Backend should be accessible
curl http://localhost:5041/api/auth/register
```

### Step 2: Restart Angular Dev Server
```bash
# Kill existing process (if any)
# Then:
npm start
```

### Step 3: Open Browser Console
1. Open `http://localhost:4200`
2. Press `F12` to open Developer Tools
3. Go to **Console** tab
4. Try to register
5. Check console for detailed error messages

## API Endpoint Mapping

The proxy now routes all requests like this:

| Frontend Request | Proxied To |
|-----------------|-----------|
| `/api/auth/register` | `http://localhost:5041/api/auth/register` |
| `/api/ticket/create` | `http://localhost:5041/api/ticket/create` |
| `/api/notifications/` | `http://localhost:5041/api/notifications/` |
| `/api/agents` | `http://localhost:5041/api/agents` |
| `/api/assignments` | `http://localhost:5041/api/assignments` |

## Troubleshooting

### Still Getting CORS Error?

1. **Backend not running?**
   - Check if `http://localhost:5041` is accessible
   - Check backend logs for errors

2. **Wrong port number?**
   - Update proxy.conf.json with correct target URL
   - Verify with backend team/documentation

3. **Backend still redirecting?**
   - Contact backend team
   - Ask them to ensure CORS middleware runs first
   - Ask them not to redirect on OPTIONS requests

4. **Still seeing "Redirect is not allowed"?**
   - Backend is still redirecting on preflight
   - Backend CORS config is wrong
   - Contact backend team with error message

### Debug Mode

The proxy config has `"logLevel": "debug"` enabled. Check the terminal output when making requests:

```bash
# You should see messages like:
# [HPM] GET /api/auth/register -> http://localhost:5041/api/auth/register
```

If no messages appear, the proxy isn't intercepting requests.

## Production Deployment

When deploying to production:

1. **Remove proxy** - It only works in development
2. **Deploy frontend and backend on same origin** - e.g., both under `example.com`
3. **Or use API gateway** - Place both behind a single domain with path routing
4. **Backend must have proper CORS headers** - For cross-domain scenarios

### Example Production Setup:

```
Frontend: https://example.com/
Backend API: https://example.com/api/

Request to: /api/auth/register
Serves from: example.com/api/auth/register
No CORS issue because same origin!
```

---

**Next Steps:**
1. Verify backend is running on `http://localhost:5041`
2. Restart `npm start`
3. Try registering again
4. Check browser console (F12) for detailed error messages
