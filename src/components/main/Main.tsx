import React, { useState } from "react";
import Student from "../student/Student";
import Form from "../form/Form";
import type { StudentType } from "../../types";

const Main: React.FC = () => {
  const [changePage, setChangePage] = useState<boolean>(true);

  const [data, setData] = useState<StudentType[]>([
    {
      id: 1,
      fullName: "Ali Valiyev",
      email: "ali@example.com",
      password: "12345",
      birthDate: "2000-01-01",
      gender: "male",
    },
    {
      id: 2,
      fullName: "Laylo Karimova",
      email: "laylo@example.com",
      password: "qwerty",
      birthDate: "1999-12-12",
      gender: "female",
    },
  ]);

  const handleChangePage = () => {
    setChangePage(!changePage);
  };

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = (newStudent: StudentType) => {
    setData((prev) => [...prev, newStudent]);
    setChangePage(true);
  };

  return (
    <section>
      <div className="container mx-auto flex justify-center flex-col items-center gap-10">
        <div className='mt-10 w-30 rounded-4xl h-15 flex font-bold text-white'>
          <button
            onClick={handleChangePage}
            className={changePage ? 'w-[100%] rounded-4xl h-full bg-[#00a37a]' : 'w-[100%] rounded-4xl h-full bg-[#007e73]'}
          >
            {changePage ? "Form" : "Student"}
          </button>
        </div>

        {changePage
          ? <Student data={data} handleDelete={handleDelete} />
          : <Form handleAdd={handleSubmit} />}
      </div>
    </section>
  );
};

export default React.memo(Main);
