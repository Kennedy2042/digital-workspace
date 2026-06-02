"use client";

import React, { useEffect, useState } from "react";

export default function DigitalItemList() {
  const [items, setItems] = useState<any[]>([]);

  const fetchItems = async () => {
  try {
    const res = await fetch("/api/digital-items");

    console.log("Status:", res.status);

    const text = await res.text();
    console.log("Response:", text);

    const data = JSON.parse(text);

    setItems(data);
  } catch (error) {
    // console.error(error);
  }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <h2 className="text-black text-lg font-semibold mb-4">Digital Items</h2>

      <div className="space-y-3">
        {items.length === 0 && <p className="text-black">No items yet...</p>}

        {items.map((item) => (
          <div
            key={item._id || item.id}
            className="border rounded-lg p-3 hover:shadow-sm transition"
          >
            <h3 className="font-semibold text-black">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
