import { useEffect, useState } from "react";
import API from "../services/api";

// 1. ADDED: Helper function placed outside the component
const calculateProgress = (roadmap) => {
  let total = 0;
  let completed = 0;
  ["beginner", "intermediate", "advanced"].forEach((level) => {
    roadmap[level]?.forEach((item) => {
      total++;
      if (item.completed) completed++;
    });
  });
  return total === 0 ? 0 : Math.round((completed / total) * 100);
};

function SavedRoadmaps() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await API.get("/api/roadmap/my", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setData(res.data);
    };
    fetch();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Saved Roadmaps</h1>
      {data.map((roadmapItem) => {
        // 2. ADDED: Calculate progress for each specific roadmap item here
        const progress = calculateProgress(roadmapItem.roadmap);

        return (
          <div key={roadmapItem._id} className="border p-4 mt-4">
            <h2 className="font-bold text-lg">
              {roadmapItem.skill} ({roadmapItem.level})
            </h2>

            {/* 3. ADDED: Progress Bar UI */}
            <h3 className="mt-2 font-semibold">Progress: {progress}%</h3>
            <div className="w-full bg-gray-300 h-4 rounded mt-2">
              <div
                className="bg-green-500 h-4 rounded transition-all"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <button
  onClick={async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    await API.delete(`/api/roadmap/${roadmapItem._id}`, {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });

    // Remove from UI
    setData((prev) =>
      prev.filter((item) => item._id !== roadmapItem._id)
    );
  }}
  className="bg-red-500 text-white px-3 py-1 rounded mt-2"
>
  Delete
</button>

            {Object.entries(roadmapItem.roadmap).map(([key, items]) => (
              <div key={key} className="mt-3">
                <h3 className="font-semibold capitalize">{key}</h3>
                <ul className="ml-6">
                  {items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={item.completed || false}
                        onChange={async () => {
                          const user = JSON.parse(localStorage.getItem("user"));
                          const res = await API.put(
                            "/api/roadmap/toggle",
                            {
                              roadmapId: roadmapItem._id,
                              section: key,
                              topicIndex: i,
                            },
                            {
                              headers: { Authorization: `Bearer ${user.token}` },
                            }
                          );
                          setData((prev) =>
                            prev.map((r) =>
                              r._id === roadmapItem._id ? res.data : r
                            )
                          );
                        }}
                      />
                      <span className={item.completed ? "line-through" : ""}>
                        {item.topic}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">
                        ({item.duration})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default SavedRoadmaps;









// import { useEffect, useState } from "react";
// import API from "../services/api";

// function SavedRoadmaps() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     const fetch = async () => {
//       const user = JSON.parse(localStorage.getItem("user"));

//       const res = await API.get("/api/roadmap/my", {
//         headers: {
//           Authorization: `Bearer ${user.token}`,
//         },
//       });

//       setData(res.data);
//     };

//     fetch();
//   }, []);




//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold">Saved Roadmaps</h1>

//       {data.map((roadmapItem) => (
//         <div key={roadmapItem._id} className="border p-4 mt-4">
          
//           <h2 className="font-bold text-lg">
//             {roadmapItem.skill} ({roadmapItem.level})
//           </h2>

//           {Object.entries(roadmapItem.roadmap).map(([key, items]) => (
//             <div key={key} className="mt-3">
//               <h3 className="font-semibold capitalize">{key}</h3>

//               <ul className="ml-6">
//                 {items.map((item, i) => (
//                   <li key={i} className="flex items-center gap-2">

//                     {/* CHECKBOX */}
//                     <input
//                       type="checkbox"
//                       checked={item.completed || false}
//                       onChange={async () => {
//                         const user = JSON.parse(localStorage.getItem("user"));

//                         const res = await API.put(
//                           "/api/roadmap/toggle",
//                           {
//                             roadmapId: roadmapItem._id,
//                             section: key,
//                             topicIndex: i,
//                           },
//                           {
//                             headers: {
//                               Authorization: `Bearer ${user.token}`,
//                             },
//                           }
//                         );

//                         // update UI instantly
//                         setData((prev) =>
//                           prev.map((r) =>
//                             r._id === roadmapItem._id ? res.data : r
//                           )
//                         );
//                       }}
//                     />

//                     {/* ✅ TEXT */}
//                     <span className={item.completed ? "line-through" : ""}>
//                       {item.topic}
//                     </span>

//                     <span className="text-sm text-gray-500 ml-2">
//                       ({item.duration})
//                     </span>

//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default SavedRoadmaps;




// // import { useEffect, useState } from "react";
// // import API from "../services/api";

// // function SavedRoadmaps() {
// //   const [data, setData] = useState([]);

// //   useEffect(() => {
// //     const fetch = async () => {
// //       const user = JSON.parse(localStorage.getItem("user"));

// //       const res = await API.get("/api/roadmap/my", {
// //         headers: {
// //           Authorization: `Bearer ${user.token}`,
// //         },
// //       });

// //       setData(res.data);
// //     };

// //     fetch();
// //   }, []);

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-2xl font-bold">Saved Roadmaps</h1>

// //       {data.map((item) => (
// //         <div key={item._id} className="border p-4 mt-4">
// //           <h2 className="font-bold">{item.skill}</h2>
// //           <p>{item.level}</p>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // export default SavedRoadmaps;