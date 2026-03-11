import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-592d9bd9/health", (c) => {
  return c.json({ status: "ok" });
});

// ========== Enumerator Endpoints ==========

// Get all enumerators
app.get("/make-server-592d9bd9/enumerators", async (c) => {
  try {
    const enumerators = await kv.getByPrefix("enumerator:");
    return c.json({ success: true, data: enumerators });
  } catch (error) {
    console.log("Error fetching enumerators:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get single enumerator by ID
app.get("/make-server-592d9bd9/enumerators/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const enumerator = await kv.get(`enumerator:${id}`);
    
    if (!enumerator) {
      return c.json({ success: false, error: "Enumerator not found" }, 404);
    }
    
    return c.json({ success: true, data: enumerator });
  } catch (error) {
    console.log("Error fetching enumerator:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Create new enumerator
app.post("/make-server-592d9bd9/enumerators", async (c) => {
  try {
    const body = await c.req.json();
    const { enumerator, userName } = body;
    
    if (!enumerator || !enumerator.id) {
      return c.json({ success: false, error: "Invalid enumerator data" }, 400);
    }
    
    // Save enumerator
    await kv.set(`enumerator:${enumerator.id}`, enumerator);
    
    // Create blockchain transaction
    const transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      action: "Add",
      userRole: "Admin",
      userName: userName || "Admin User",
      enumeratorId: enumerator.id,
      enumeratorName: `${enumerator.firstName} ${enumerator.middleName?.[0] || ''}. ${enumerator.lastName}`,
      timestamp: new Date().toISOString(),
      transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      details: "New enumerator added to registry"
    };
    
    await kv.set(`transaction:${transaction.id}`, transaction);
    
    return c.json({ success: true, data: { enumerator, transaction } });
  } catch (error) {
    console.log("Error creating enumerator:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update enumerator
app.put("/make-server-592d9bd9/enumerators/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { enumerator, userName } = body;
    
    // Check if enumerator exists
    const existing = await kv.get(`enumerator:${id}`);
    if (!existing) {
      return c.json({ success: false, error: "Enumerator not found" }, 404);
    }
    
    // Update enumerator
    const updated = { ...existing, ...enumerator, id };
    await kv.set(`enumerator:${id}`, updated);
    
    // Create blockchain transaction
    const transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      action: "Update",
      userRole: "Admin",
      userName: userName || "Admin User",
      enumeratorId: id,
      enumeratorName: `${updated.firstName} ${updated.middleName?.[0] || ''}. ${updated.lastName}`,
      timestamp: new Date().toISOString(),
      transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      details: "Enumerator profile updated"
    };
    
    await kv.set(`transaction:${transaction.id}`, transaction);
    
    return c.json({ success: true, data: { enumerator: updated, transaction } });
  } catch (error) {
    console.log("Error updating enumerator:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete enumerator
app.delete("/make-server-592d9bd9/enumerators/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { userName } = body;
    
    // Check if enumerator exists
    const enumerator = await kv.get(`enumerator:${id}`);
    if (!enumerator) {
      return c.json({ success: false, error: "Enumerator not found" }, 404);
    }
    
    // Delete enumerator
    await kv.del(`enumerator:${id}`);
    
    // Create blockchain transaction
    const transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      action: "Delete",
      userRole: "Admin",
      userName: userName || "Admin User",
      enumeratorId: id,
      enumeratorName: `${enumerator.firstName} ${enumerator.middleName?.[0] || ''}. ${enumerator.lastName}`,
      timestamp: new Date().toISOString(),
      transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      details: "Enumerator removed from registry"
    };
    
    await kv.set(`transaction:${transaction.id}`, transaction);
    
    return c.json({ success: true, data: { message: "Enumerator deleted successfully", transaction } });
  } catch (error) {
    console.log("Error deleting enumerator:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Recommend enumerator
app.post("/make-server-592d9bd9/enumerators/:id/recommend", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { userName } = body;
    
    // Get enumerator
    const enumerator = await kv.get(`enumerator:${id}`);
    if (!enumerator) {
      return c.json({ success: false, error: "Enumerator not found" }, 404);
    }
    
    // Update status to Recommended
    const updated = { ...enumerator, status: "Recommended" };
    await kv.set(`enumerator:${id}`, updated);
    
    // Create blockchain transaction
    const transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      action: "Recommend",
      userRole: "LGU",
      userName: userName || "LGU User",
      enumeratorId: id,
      enumeratorName: `${enumerator.firstName} ${enumerator.middleName?.[0] || ''}. ${enumerator.lastName}`,
      timestamp: new Date().toISOString(),
      transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      details: "Enumerator recommended for hiring"
    };
    
    await kv.set(`transaction:${transaction.id}`, transaction);
    
    return c.json({ success: true, data: { enumerator: updated, transaction } });
  } catch (error) {
    console.log("Error recommending enumerator:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update enumerator status
app.patch("/make-server-592d9bd9/enumerators/:id/status", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { status, userName } = body;
    
    // Validate status
    if (!['Available', 'Recommended', 'Hired'].includes(status)) {
      return c.json({ success: false, error: "Invalid status value" }, 400);
    }
    
    // Get enumerator
    const enumerator = await kv.get(`enumerator:${id}`);
    if (!enumerator) {
      return c.json({ success: false, error: "Enumerator not found" }, 404);
    }
    
    // Update status
    const updated = { ...enumerator, status };
    await kv.set(`enumerator:${id}`, updated);
    
    // Determine action name for transaction
    const actionMap: Record<string, string> = {
      'Available': 'Status Change',
      'Recommended': 'Recommend',
      'Hired': 'Hire'
    };
    
    // Create blockchain transaction
    const transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      action: actionMap[status] || 'Status Change',
      userRole: "Admin",
      userName: userName || "Admin User",
      enumeratorId: id,
      enumeratorName: `${enumerator.firstName} ${enumerator.middleName?.[0] || ''}. ${enumerator.lastName}`,
      timestamp: new Date().toISOString(),
      transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      details: `Status changed to ${status}`
    };
    
    await kv.set(`transaction:${transaction.id}`, transaction);
    
    return c.json({ success: true, data: { enumerator: updated, transaction } });
  } catch (error) {
    console.log("Error updating status:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Log edit attempt
app.post("/make-server-592d9bd9/enumerators/:id/log-edit-attempt", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { attemptedBy, lockedBy } = body;
    
    // Get enumerator
    const enumerator = await kv.get(`enumerator:${id}`);
    if (!enumerator) {
      return c.json({ success: false, error: "Enumerator not found" }, 404);
    }
    
    // Create blockchain transaction for edit attempt
    const transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      action: "Edit Attempt",
      userRole: "Admin",
      userName: attemptedBy || "Unknown User",
      enumeratorId: id,
      enumeratorName: `${enumerator.firstName} ${enumerator.middleName?.[0] || ''}. ${enumerator.lastName}`,
      timestamp: new Date().toISOString(),
      transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      details: `Edit attempt blocked - record currently being edited by ${lockedBy}`
    };
    
    await kv.set(`transaction:${transaction.id}`, transaction);
    
    return c.json({ success: true, data: { transaction } });
  } catch (error) {
    console.log("Error logging edit attempt:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== Transaction Endpoints ==========

// Get all transactions
app.get("/make-server-592d9bd9/transactions", async (c) => {
  try {
    const transactions = await kv.getByPrefix("transaction:");
    // Sort by timestamp descending
    const sorted = transactions.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return c.json({ success: true, data: sorted });
  } catch (error) {
    console.log("Error fetching transactions:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== Initialization Endpoint ==========

// Initialize database with sample data
app.post("/make-server-592d9bd9/initialize", async (c) => {
  try {
    // Check if already initialized
    const existing = await kv.getByPrefix("enumerator:");
    if (existing.length > 0) {
      return c.json({ success: true, message: "Database already initialized", skipped: true });
    }
    
    // Sample enumerators
    const sampleEnumerators = [
      {
        id: "enum-001",
        lastName: "Santos",
        firstName: "Maria",
        middleName: "Reyes",
        schoolGraduated: "University of the Philippines",
        experience: "5 years in census data collection",
        address: "Quezon City, Metro Manila",
        status: "Available",
        documentLinks: ["https://drive.google.com/resume.pdf"],
        email: "maria.santos@email.com",
        phone: "+63 917 123 4567",
        skills: ["Data Collection", "Field Survey", "MS Office"]
      },
      {
        id: "enum-002",
        lastName: "Cruz",
        firstName: "Juan",
        middleName: "dela",
        schoolGraduated: "Ateneo de Manila University",
        experience: "3 years in field enumeration",
        address: "Makati City, Metro Manila",
        status: "Available",
        documentLinks: ["https://drive.google.com/resume.pdf"],
        email: "juan.cruz@email.com",
        phone: "+63 917 234 5678",
        skills: ["GIS Mapping", "Data Entry", "Survey Tools"]
      },
      {
        id: "enum-003",
        lastName: "Bautista",
        firstName: "Ana",
        middleName: "Lopez",
        schoolGraduated: "De La Salle University",
        experience: "7 years in census operations",
        address: "Manila City, Metro Manila",
        status: "Available",
        documentLinks: ["https://drive.google.com/resume.pdf"],
        email: "ana.bautista@email.com",
        phone: "+63 917 345 6789",
        skills: ["Team Leadership", "Data Analysis", "Training"]
      }
    ];
    
    // Save enumerators
    for (const enumerator of sampleEnumerators) {
      await kv.set(`enumerator:${enumerator.id}`, enumerator);
    }
    
    // Create initial transactions
    const timestamp = new Date().toISOString();
    for (let i = 0; i < sampleEnumerators.length; i++) {
      const enumerator = sampleEnumerators[i];
      const transaction = {
        id: `tx-init-${i + 1}`,
        action: "Add",
        userRole: "Admin",
        userName: "System Administrator",
        enumeratorId: enumerator.id,
        enumeratorName: `${enumerator.firstName} ${enumerator.middleName[0]}. ${enumerator.lastName}`,
        timestamp: timestamp,
        transactionHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
        details: "Initial enumerator added to registry"
      };
      await kv.set(`transaction:${transaction.id}`, transaction);
    }
    
    return c.json({ 
      success: true, 
      message: "Database initialized with sample data",
      enumeratorCount: sampleEnumerators.length,
      transactionCount: sampleEnumerators.length
    });
  } catch (error) {
    console.log("Error initializing database:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);