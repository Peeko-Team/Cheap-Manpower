"use client";

import { DataTableProps, ListDataTypes } from "@/app/types/types";

import { useState } from "react";

export default function Table() {
   const [listData, setListData] = useState<ListDataTypes[]>([]);
   const [loading, setLoading] = useState<boolean>(false);
   const [errorMsg, setErrorMsg] = useState<string | null>(null);

   const load = async () => {
      setErrorMsg(null);
      setLoading(true);
      try {
         const response = await fetch("/api", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
               eopjong_gbcd: 1,
               al_eopjong_gbcd: "11111,11112",
               gongtong_cd: "01",
               sido_addr: "서울특별시",
            }),
         });

         if (!response.ok) {
            const text = await response.text();
            throw new Error(`(${response.status}) ${text || "fetch 실패"}`);
         }

         const data = await response.json();
         const rows = Array.isArray(data?.rows)
            ? (data.rows as ListDataTypes[])
            : [];
         setListData(rows);
      } catch (err) {
         console.error("에러:", err);
         setErrorMsg(err instanceof Error ? err.message : "에러");
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="p-6">
         <button
            onClick={load}
            disabled={loading}
            className="border px-3 py-2 rounded disabled:opacity-50"
         >
            {loading ? "로딩중" : "불러오기"}
         </button>

         {errorMsg && (
            <p className="mt-3 text-red-600 text-sm">요청 실패: {errorMsg}</p>
         )}

         {!loading && !errorMsg && (
            <>
               <p className="mt-3 text-xs text-gray-500">
                  총 {listData.length.toLocaleString()}건
               </p>
               <DataTable data={listData} />
            </>
         )}
      </div>
   );
}

function DataTable({ data }: DataTableProps) {
   const headers = ["업체명", "선정년도"];

   return (
      <table className="mt-4 border-collapse min-w-full text-sm">
         <thead>
            <tr>
               {headers.map((header) => (
                  <th key={header} className="border px-2 py-1 text-left">
                     {header}
                  </th>
               ))}
            </tr>
         </thead>

         <tbody>
            {data.length === 0 ? (
               <tr>
                  <td
                     colSpan={headers.length}
                     className="border px-2 py-6 text-center text-gray-500"
                  >
                     No data.
                  </td>
               </tr>
            ) : (
               data.map((row, idx) => (
                  <tr key={idx} className="odd:bg-gray-50">
                     <td className="border px-2 py-1">{row.업체명 ?? ""}</td>
                     <td className="border px-2 py-1">{row.선정년도 ?? ""}</td>
                  </tr>
               ))
            )}
         </tbody>
      </table>
   );
}
