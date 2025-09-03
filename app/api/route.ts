export const runtime = "nodejs";

import * as XLSX from "xlsx";

const MMA_URL =
   "https://work.mma.go.kr/caisBYIS/search/downloadBYJJEopCheExcel.do";

export async function POST(req: Request) {
   const { eopjong_gbcd, al_eopjong_gbcd, sido_addr, gongtong_cd, eopche_nm } =
      await req.json();

   const form = new URLSearchParams();
   if (eopjong_gbcd) form.set("eopjong_gbcd", String(eopjong_gbcd)); // 복무형태
   if (al_eopjong_gbcd) form.set("al_eopjong_gbcd", String(al_eopjong_gbcd)); // 업종코드
   if (gongtong_cd) form.set("gongtong_cd", String(gongtong_cd)); // 기업규모
   if (sido_addr) form.set("sido_addr", String(sido_addr)); // 지역
   if (eopche_nm) form.set("eopche_nm", String(eopche_nm)); // 회사명

   const mmaRes = await fetch(MMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
   });

   if (!mmaRes.ok) {
      return new Response(
         JSON.stringify({ error: true, status: mmaRes.status }),
         {
            status: 502,
            headers: { "Content-Type": "application/json" },
         }
      );
   }

   const ab = await mmaRes.arrayBuffer();

   const wb = XLSX.read(Buffer.from(ab));
   const ws = wb.Sheets[wb.SheetNames[0]];
   const rows = XLSX.utils.sheet_to_json(ws, { defval: "" });

   return Response.json({ rows });
}
