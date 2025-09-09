"use client";

import { useEffect, useState } from "react";

export default function Lab2() {
  const [objects, setObjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://api.thedogapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=3"
        );
        const json = await res.json();
        setObjects(json);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-4">Random Dogs</h1>

      <div className="flex flex-wrap gap-20">
        {objects.map((item) => (
          <div key={item.id} className="bg-gray-800 p-4 rounded shadow-lg shadow-white flex flex-col">
            <p className="mb-2">ID: {item.id}</p>
            <p className="mb-2 text-blue-300">Width: {item.width} g</p>
            <p className="mb-2">Height: {item.height}</p>
            <img
              src={item.url}
              className="h-36 w-36 object-cover rounded"
            />
            <p className="text-blue-300">My Dog</p>
          </div>
        ))}
      </div>
    </div>
  );
}

