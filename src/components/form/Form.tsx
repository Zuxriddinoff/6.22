import React, { useState, type FC } from "react";
import type { StudentType } from "../../types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

interface FormProps {
  handleAdd: (newStudent: StudentType) => void;
}

const initialState: Omit<StudentType, "id"> = {
  fullName: "",
  email: "",
  password: "",
  birthDate: "",
  gender: "male",
};

const Form: FC<FormProps> = ({ handleAdd }) => {
  const [formData, setFormData] = useState(initialState);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: StudentType = {
      id: Date.now(),
      ...formData,
    };
    handleAdd(newStudent);
    setFormData(initialState);
  };

  return (
    <div className="w-[80%] mx-auto pt-10 pl-7 pr-7 pb-10 bg-white">
      <h3 className="text-4xl font-extrabold text-center pb-7">Student Form</h3>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <label htmlFor="fullName" className="pb-2 font-medium">Full Name</label>
        <input
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          type="text"
          id="fullName"
          placeholder="Enter your full name"
          className="border border-[#999] rounded-[3px] pt-3 pb-3 pl-2"
        />

        <label htmlFor="email" className="pb-2 font-medium pt-4">Email address</label>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          id="email"
          placeholder="Enter your email address"
          className="border border-[#999] rounded-[3px] pt-3 pb-3 pl-2"
        />

        <label htmlFor="password" className="pb-2 font-medium pt-4">Password</label>
        <div className="border border-[#999] rounded-[3px] pt-3 pb-3 pl-2 pr-2 flex justify-between items-center focus-within:border-[#000000] focus-within:border-2">
          <input
            name="password"
            value={formData.password}
            onChange={handleChange}
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="Enter your password"
            className="outline-none w-full"
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              className="text-[#555] cursor-pointer ml-2"
            />
          </button>
        </div>

        <label htmlFor="birthDate" className="pb-2 font-medium pt-4">Birth date</label>
        <input
          name="birthDate"
          value={formData.birthDate}
          onChange={handleChange}
          type="date"
          id="birthDate"
          className="border border-[#999] rounded-[3px] pt-3 pb-3 pl-2"
        />

        <label htmlFor="gender" className="pb-2 font-medium pt-4">Select gender</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          id="gender"
          className="border border-[#999] rounded-[3px] pt-3 pb-3 pl-2"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <button
          type="submit"
          className="border border-[#999] rounded-[3px] pt-3 pb-3 pl-2 mt-8 bg-[#007e73] text-white font-bold"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default React.memo(Form);
