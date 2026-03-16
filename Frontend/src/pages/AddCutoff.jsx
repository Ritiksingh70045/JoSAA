import { useState } from "react";
import axios from "../api/axios";
import toast from "react-hot-toast";

const AddCutoff = () => {
  const [formData, setFormData] = useState({
    collegeType: "IIT",
    year: 2024,
    collegeName: "",
    round: 1,
    openingRank: "",
    closingRank: "",
    branch: "Computer Science & Engineering",
    quota: "AI",
    category: "OPEN",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/cutoffs/add", formData);
      toast.success("Data inserted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error inserting data");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-xl w-full max-w-xl grid grid-cols-1 gap-4"
      >
        <h2 className="text-2xl font-bold text-center mb-2">
          Add Cutoff Data (TEMP)
        </h2>

        {/* College Type */}
        <select name="collegeType" onChange={handleChange} value={formData.collegeType}>
          {["IIT", "NIT", "IIIT", "GFTI"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* College Name */}
        <input
          name="collegeName"
          placeholder="College Name"
          onChange={handleChange}
          required
        />

        {/* Branch */}
        <select name="branch" onChange={handleChange}>
          {[
            "Computer Science & Engineering",
            "Mechanical Engineering",
            "Electrical Engineering",
            "Electronics & Communication Engineering",
            "Civil Engineering",
            "Chemical Engineering",
          ].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Year */}
        <select name="year" onChange={handleChange}>
          {[2025, 2024, 2023].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Round */}
        <select name="round" onChange={handleChange}>
          {[1, 2, 3, 4, 5].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Category */}
        <select name="category" onChange={handleChange}>
          {["OPEN", "OBC", "SC"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Quota */}
        <select name="quota" onChange={handleChange}>
          {["AI", "HS", "OS"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Ranks */}
        <input
          type="number"
          name="openingRank"
          placeholder="Opening Rank"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="closingRank"
          placeholder="Closing Rank"
          onChange={handleChange}
          required
        />

        <button className="bg-blue-600 py-2 rounded-lg">
          Add Data
        </button>
      </form>
    </div>
  );
};

export default AddCutoff;
