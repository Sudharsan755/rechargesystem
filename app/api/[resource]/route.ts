import { NextRequest, NextResponse } from "next/server";

const BIN_ID = process.env.JSONBIN_BIN_ID;
const ACCESS_KEY = process.env.JSONBIN_ACCESS_KEY;

const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

const allowedResources = ["users", "plans", "recharges"];

type StoreData = {
  users: any[];
  plans: any[];
  recharges: any[];
};

function validateConfig() {
  if (!BIN_ID || !ACCESS_KEY) {
    throw new Error("JSONBin environment variables are missing");
  }
}

async function getStore(): Promise<StoreData> {
  validateConfig();

  const response = await fetch(`${JSONBIN_URL}/latest`, {
    method: "GET",
    headers: {
      "X-Access-Key": ACCESS_KEY!,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`JSONBin GET failed: ${errorText}`);
  }

  const result = await response.json();
  return result.record;
}

async function saveStore(data: StoreData) {
  validateConfig();

  const response = await fetch(JSONBIN_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Access-Key": ACCESS_KEY!,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`JSONBin PUT failed: ${errorText}`);
  }

  return response.json();
}

function createId() {
  return crypto.randomUUID();
}

// GET
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const { resource } = await params;

    if (!allowedResources.includes(resource)) {
      return NextResponse.json(
        { error: "Invalid resource" },
        { status: 400 }
      );
    }

    const store = await getStore();

    let data = store[resource as keyof StoreData];

    const userPhone = request.nextUrl.searchParams.get("userPhone");

    if (resource === "recharges" && userPhone) {
      data = data.filter(
        (item: any) =>
          String(item.userPhone).trim() === String(userPhone).trim()
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("GET API ERROR:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to fetch data",
      },
      { status: 500 }
    );
  }
}

// POST
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const { resource } = await params;

    if (!allowedResources.includes(resource)) {
      return NextResponse.json(
        { error: "Invalid resource" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const store = await getStore();

    const newItem = {
      ...body,
      id: body.id ?? createId(),
    };

    store[resource as keyof StoreData].push(newItem);

    await saveStore(store);

    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    console.error("POST API ERROR:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to create data",
      },
      { status: 500 }
    );
  }
}

// PUT
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const { resource } = await params;

    if (!allowedResources.includes(resource)) {
      return NextResponse.json(
        { error: "Invalid resource" },
        { status: 400 }
      );
    }

    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        { error: "id is required" },
        { status: 400 }
      );
    }

    const store = await getStore();

    const items = store[resource as keyof StoreData];

    const index = items.findIndex(
      (item: any) => String(item.id) === String(body.id)
    );

    if (index === -1) {
      return NextResponse.json(
        { error: "Record not found" },
        { status: 404 }
      );
    }

    items[index] = {
      ...items[index],
      ...body,
    };

    await saveStore(store);

    return NextResponse.json(items[index]);
  } catch (error) {
    console.error("PUT API ERROR:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to update data",
      },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const { resource } = await params;

    if (!allowedResources.includes(resource)) {
      return NextResponse.json(
        { error: "Invalid resource" },
        { status: 400 }
      );
    }

    const id = request.nextUrl.searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "id is required" },
        { status: 400 }
      );
    }

    const store = await getStore();

    const items = store[resource as keyof StoreData];

    const index = items.findIndex(
      (item: any) => String(item.id) === String(id)
    );

    if (index === -1) {
      return NextResponse.json(
        { error: "Record not found" },
        { status: 404 }
      );
    }

    const deletedItem = items.splice(index, 1)[0];

    await saveStore(store);

    return NextResponse.json(deletedItem);
  } catch (error) {
    console.error("DELETE API ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to delete data",
      },
      { status: 500 }
    );
  }
}