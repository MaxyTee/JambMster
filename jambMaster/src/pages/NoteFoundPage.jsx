import React from "react";
import { useNavigate } from "react-router-dom";

const NoteFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen items-center justify-center">
      <div className=" bg-amber-300 text-center w-md items-center">
        <h1 className="text-6xl font-bold ">404</h1>
        <p className="text-gray-600">Page Not Found</p>
        <button onClick={() => navigate("/")}>Dashboard</button>
      </div>
    </div>
  );
};

export default NoteFoundPage;
