import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

const filePath = path.join(process.cwd(), "data", "todos.json");

export async function GET() {
    const data = fs.readFileSync(filePath, "utf-8");
    return NextResponse.json(JSON.parse(data));
}

export async function POST(request) {
    const newTodos = await request.json();
    fs.writeFileSync(filePath, JSON.stringify(newTodos, null, 2));
}
