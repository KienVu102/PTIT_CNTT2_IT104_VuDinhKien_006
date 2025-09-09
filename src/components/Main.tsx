import { useState, useEffect } from "react";
import AddProduct from "./AddBill";
import TableBill from "./TableBill";
import { ThunderboltOutlined } from "@ant-design/icons";

interface Product {
  uid: string;
  title: string;
  cost: number;
  available: boolean;
}

export default function Main() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("productList");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setItems(parsed);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("productList", JSON.stringify(items));
  }, [items]);

  const addNewItem = (data: {
    title: string;
    cost: number;
    available: boolean;
  }) => {
    const newItem: Product = { uid: Date.now().toString(), ...data };
    setItems((prev) => [...prev, newItem]);
  };

  return (
    <main>
      <h2
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          backgroundColor: "#f0b100",
          padding: "25px 0",
          margin: 0,
          color: "#fff",
          borderRadius: "10px",
        }}
      >
        <span>
          <ThunderboltOutlined />
        </span>
        <span>Quản lý hóa đơn tiền điện</span>
      </h2>
      <AddProduct onCreate={addNewItem} />
      <TableBill bills={items} onChange={setItems} />
    </main>
  );
}
