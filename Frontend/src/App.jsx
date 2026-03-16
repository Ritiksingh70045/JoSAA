import { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    round: "",
    collegeType: "",
    branch: "",
    year: "",
    gender: "",
    category: "",
    quota: "", // ✅ added
  });

  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setShowResults(false);

    const payload = {
      ...formData,
      round: Number(formData.round),
      year: Number(formData.year),
    };

    try {
      const res = await fetch("http://localhost:5000/api/cutoff/filter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResults(data.data || []);
      setShowResults(true);
    } catch (err) {
      console.error("Error fetching cutoffs", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
          JoSAA Counsellor
        </h1>
        <p className="text-gray-400 text-center mb-8">
          View historical JoSAA cutoffs based on filters
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900/80 backdrop-blur rounded-2xl shadow-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Round */}
          <div>
            <label className="block text-sm mb-2">Round</label>
            <select
              name="round"
              value={formData.round}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              {[1, 2, 3, 4, 5].map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* College Type */}
          <div>
            <label className="block text-sm mb-2">College Type</label>
            <select
              name="collegeType"
              value={formData.collegeType}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              {["IIT", "NIT", "IIIT", "GFTI"].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Branch */}
          <div>
            <label className="block text-sm mb-2">Branch</label>
            <select
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              {[
                "Computer Science & Engineering",
                "Mechanical Engineering",
                "Electrical Engineering",
                "Electronics & Communication Engineering",
                "Chemical Engineering",
                "Civil Engineering",
              ].map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm mb-2">Year</label>
            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              {[2025, 2024, 2023].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm mb-2">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              {["OPEN", "OBC", "SC"].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* ✅ Quota (ONLY addition) */}
          <div>
            <label className="block text-sm mb-2">Quota</label>
            <select
              name="quota"
              value={formData.quota}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2"
            >
              <option value="">Select</option>
              <option value="AI">AI</option>
              <option value="HS">HS</option>
              <option value="OS">OS</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-lg py-3 font-semibold"
            >
              {loading ? "Loading..." : "Find Colleges"}
            </button>
          </div>
        </form>

        {showResults && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6">Matching Cutoffs</h2>

            {results.length === 0 ? (
              <p className="text-gray-400">
                No records found for selected filters.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((college, index) => (
                  <div
                    key={index}
                    className="bg-gray-900/80 rounded-xl p-5 border border-gray-800"
                  >
                    <h3 className="text-lg font-bold">
                      {college.collegeName}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Branch: {college.branch}
                    </p>
                    <p className="text-gray-400 text-sm">
                      Opening Rank: {college.openingRank}
                    </p>
                    <p className="text-gray-400 text-sm">
                      Closing Rank: {college.closingRank}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;



// import { useState } from "react";

// const BRANCHES = [
//   "Computer Science & Engineering",
//   "Mechanical Engineering",
//   "Electrical Engineering",
//   "Electronics & Communication Engineering",
//   "Chemical Engineering",
//   "Civil Engineering",
// ];

// const App = () => {
//   const [form, setForm] = useState({
//     collegeType: "",
//     year: "",
//     collegeName: "",
//     round: "",
//     openingRank: "",
//     closingRank: "",
//     branch: "",
//     quota: "",
//     category: "",
//     gender: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:5000/api/cutoff/add", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...form,
//           year: Number(form.year),
//           round: Number(form.round),
//           openingRank: Number(form.openingRank),
//           closingRank: Number(form.closingRank),
//         }),
//       });

//       if (!res.ok) {
//         const err = await res.json();
//         throw new Error(err.message || "Failed");
//       }

//       alert("Inserted successfully ✅");

//       setForm({
//         collegeType: "",
//         year: "",
//         collegeName: "",
//         round: "",
//         openingRank: "",
//         closingRank: "",
//         branch: "",
//         quota: "",
//         category: "",
//         gender: "",
//       });
//     } catch (err) {
//       alert(`Error inserting data ❌\n${err.message}`);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-gray-800 p-6 rounded-xl grid grid-cols-2 gap-4 w-[800px]"
//       >
//         {/* College Name */}
//         <input
//           name="collegeName"
//           placeholder="College Name"
//           value={form.collegeName}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         />

//         {/* Branch */}
//         <select
//           name="branch"
//           value={form.branch}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         >
//           <option value="">Branch</option>
//           {BRANCHES.map((b) => (
//             <option key={b} value={b}>
//               {b}
//             </option>
//           ))}
//         </select>

//         {/* Year */}
//         <input
//           name="year"
//           type="number"
//           placeholder="Year"
//           value={form.year}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         />

//         {/* Round */}
//         <input
//           name="round"
//           type="number"
//           min="1"
//           max="5"
//           placeholder="Round"
//           value={form.round}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         />

//         {/* Opening Rank */}
//         <input
//           name="openingRank"
//           type="number"
//           placeholder="Opening Rank"
//           value={form.openingRank}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         />

//         {/* Closing Rank */}
//         <input
//           name="closingRank"
//           type="number"
//           placeholder="Closing Rank"
//           value={form.closingRank}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         />

//         {/* College Type */}
//         <select
//           name="collegeType"
//           value={form.collegeType}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         >
//           <option value="">College Type</option>
//           <option>IIT</option>
//           <option>NIT</option>
//           <option>IIIT</option>
//           <option>GFTI</option>
//         </select>

//         {/* Quota */}
//         <select
//           name="quota"
//           value={form.quota}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         >
//           <option value="">Quota</option>
//           <option>AI</option>
//           <option>HS</option>
//           <option>OS</option>
//         </select>

//         {/* Category */}
//         <select
//           name="category"
//           value={form.category}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         >
//           <option value="">Category</option>
//           <option>OPEN</option>
//           <option>OBC</option>
//           <option>SC</option>
//         </select>

//         {/* Gender */}
//         <select
//           name="gender"
//           value={form.gender}
//           onChange={handleChange}
//           className="p-2 bg-gray-700 rounded"
//           required
//         >
//           <option value="">Gender</option>
//           <option>Male</option>
//           <option>Female</option>
//         </select>

//         <button className="col-span-2 bg-blue-600 py-2 rounded hover:bg-blue-700">
//           Insert Data
//         </button>
//       </form>
//     </div>
//   );
// };

// export default App;
