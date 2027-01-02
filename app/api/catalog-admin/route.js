import admin from "../../../lib/catalog-admin-server.cjs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function POST(req) {
  try {
    const body=await req.json();
    const result=await admin.dispatch(body, req.headers.get("authorization"), "lace");
    return Response.json(result.data,{status:result.status,headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"}});
  } catch (e) { console.error("Invalid catalog request"); return Response.json({error:"Invalid request"},{status:400}); }
}

export async function GET() { const result=await admin.dispatch({action:"status"},"","lace"); return Response.json(result.data,{status:result.status,headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"}}); }
