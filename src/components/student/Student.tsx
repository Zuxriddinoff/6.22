import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { type FC } from "react";
import type { StudentType } from "../../types";

interface StudentProps {
  data: StudentType[];
  handleDelete: (id: number) => void;
}

const Student:FC<StudentProps> = ({ data, handleDelete }) => {
  return (
    <div className="w-full h-full">
      <h3 className="text-4xl font-extrabold text-center pb-7">Students</h3>
      <table className="w-full max-w-[1000px] mx-auto shadow-[0_22px_70px_4px_rgba(0,0,0,0.56)] rounded-[10px] overflow-hidden border-b-[green]">
        <thead className="bg-[#00a37a] text-white">
          <tr>
            <th className="p-[15px_10px] text-left text-[16px]">№</th>
            <th className="p-[15px_10px] text-left text-[16px]">Full Name</th>
            <th className="p-[15px_10px] text-left text-[16px]">Email</th>
            <th className="p-[15px_10px] text-left text-[16px]">Password</th>
            <th className="p-[15px_10px] text-left text-[16px]">Birth date</th>
            <th className="p-[15px_10px] text-left text-[16px]">Gender</th>
            <th className="p-[15px_10px] text-left text-[16px]">Delete</th>
          </tr>
        </thead>
        <tbody className="[&>tr:nth-child(even)]:bg-[#F3F3F3] [&>tr:nth-child(even)]:text-[#549a7b] [&>tr:nth-child(even)]:hover:bg-[rgba(129,129,128,0.301)]">
          {data?.map((item, index) => (
            <tr key={item.id} className="bg-white text-[#333] text-[15px] hover:bg-[rgba(129,129,128,0.301)]">
              <td className="p-[12px_10px] border-b border-[#ddd]">{index + 1}</td>
              <td className="p-[12px_10px] border-b border-[#ddd]">{item.fullName}</td>
              <td className="p-[12px_10px] border-b border-[#ddd]">{item.email}</td>
              <td className="p-[12px_10px] border-b border-[#ddd]">{item.password}</td>
              <td className="p-[12px_10px] border-b border-[#ddd]">{item.birthDate}</td>
              <td className="p-[12px_10px] border-b border-[#ddd]">{item.gender}</td>
              <td
                onClick={() => handleDelete(item.id)}
                className="p-[15px_10px] text-left text-[16px] cursor-pointer text-red-600"
              >
                <FontAwesomeIcon icon={faTrash} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(Student);
