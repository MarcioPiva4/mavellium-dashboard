import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

import { sanitizeData } from "@/lib/utils";

export async function GET() {
  try {
    const data = await prisma.formDataTegPro.findFirst({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(data ?? {}, { status: 200, headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    } });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erro ao buscar" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const clean = sanitizeData(body);

    const saved = await prisma.formDataTegPro.create({
      data: { values: clean },
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erro ao salvar" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const clean = sanitizeData(body);

    const latest = await prisma.formDataTegPro.findFirst({
      orderBy: { createdAt: "desc" },
    });

    if (!latest) {
      return NextResponse.json({ error: "Nenhum registro encontrado" }, { status: 404 });
    }

    const updated = await prisma.formDataTegPro.update({
      where: { id: latest.id },
      data: { values: clean },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erro ao atualizar" }, { status: 500 });
  }
}
