"use client";

import { DataTableProps, ListDataTypes } from "@/app/types/types";

import { useState } from "react";

export default function Table() {
   const [listData, setListData] = useState<ListDataTypes[]>([]);
   const [loading, setLoading] = useState(false);

   const load = async () => {
      try {
         setLoading(true);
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
            throw new Error("Failed to fetch data");
         }

         const data = await response.json();
         setListData(data.rows || []);
      } catch (error) {
         console.error("Error loading data:", error);
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="p-6">
         <button onClick={load} className="border px-3 py-2 rounded">
            불러오기
         </button>
         {loading ? <p>로딩중…</p> : <DataTable data={listData} />}
      </div>
   );
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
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
            {data.map((row, index) => (
               <tr key={index} className="odd:bg-gray-50">
                  <td className="border px-2 py-1">{row.업체명}</td>
                  <td className="border px-2 py-1">{row.선정년도}</td>
               </tr>
            ))}
         </tbody>
      </table>
   );
};
