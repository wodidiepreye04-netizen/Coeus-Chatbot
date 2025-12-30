
export const triggerN8nAuth = async (email: string, role: string, stage: 'request_otp' | 'verify_otp') => {
  const N8N_URL = 'https://coeusng.app.n8n.cloud/mcp-server/http';
  const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3NGFiMDQ3Ny1mYTMxLTQyNDAtYTQ2Ni03ZTk1NWVkMmI2MTUiLCJpc3MiOiJuOG4iLCJhdWQiOiJtY3Atc2VydmVyLWFwaSIsImp0aSI6ImRkOGI5Njk4LWUwZmYtNGU3ZC04NzQ4LWExMTljYjczMGUyZiIsImlhdCI6MTc2NzA5OTUyMn0.tOsgPqeiLYVgvA25OqY-4IfhmY_M_Qwg6vfOAckDqQM';

  try {
    // MCP over HTTP typically requires a JSON-RPC 2.0 structure
    const payload = {
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: {
        name: stage === 'request_otp' ? "auth_request_magic_link" : "auth_verify_otp",
        arguments: {
          email,
          role,
          timestamp: new Date().toISOString()
        }
      }
    };

    const response = await fetch(N8N_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': AUTH_TOKEN
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
       console.warn(`n8n responded with status ${response.status}. The service might be temporarily unavailable or CORS restricted.`);
       return false;
    }
    
    return true; 
  } catch (error) {
    // This is where "Failed to fetch" usually lands due to CORS or network issues
    console.error("Failed to connect to n8n MCP Server:", error);
    // Return false to allow the UI to handle the fallback/demo mode
    return false;
  }
};
