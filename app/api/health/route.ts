// /Users/kianhongchee/Projects/currency-conversation-fe/app/api/health/route.ts
import { NextResponse } from "next/server";

export const GET = (): NextResponse => {
  return NextResponse.json({ data: { ok: true }, error: null, status: 200 }, { status: 200 });
};
