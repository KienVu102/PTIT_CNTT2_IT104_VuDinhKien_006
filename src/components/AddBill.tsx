import React, { useState } from "react";
import { Button, Input, Select, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";

type BillForm = {
  title: string;
  cost: number;
  available: boolean;
};

interface AddProductProps {
  onCreate: (data: BillForm) => void;
}

export default function AddProduct({ onCreate }: AddProductProps) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [available, setAvailable] = useState(true);

  const [titleError, setTitleError] = useState("");
  const [priceError, setPriceError] = useState("");

  const submitForm = (event: React.FormEvent) => {
    event.preventDefault();

    let hasError = false;

    if (!title.trim()) {
      setTitleError("Vui lòng nhập tên chủ hộ!");
      hasError = true;
    } else {
      setTitleError("");
    }

    if (!price.trim()) {
      setPriceError("Vui lòng nhập số tiền!");
      hasError = true;
    } else if (isNaN(Number(price))) {
      setPriceError("Vui lòng nhập số tiền hợp lệ!");
      hasError = true;
    } else {
      setPriceError("");
    }

    if (hasError) return;

    const newData: BillForm = {
      title: title.trim(),
      cost: Number(price),
      available,
    };

    onCreate(newData);

    setTitle("");
    setPrice("");
    setAvailable(true);
    setTitleError("");
    setPriceError("");
  };

  return (
    <section
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: 20,
        margin: "20px 0",
        boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          margin: "20px 0 20px",
        }}
      >
        <span>
          <PlusOutlined />
        </span>
        <span>Thêm hóa đơn</span>
      </header>
      <form
        onSubmit={submitForm}
        style={{ display: "flex", justifyContent: "space-evenly" }}
      >
        <div>
          <Input
            placeholder="Tên chủ hộ"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            status={titleError ? "error" : ""}
          />
          {titleError && (
            <span style={{ color: "#ff4d4f", fontSize: 13 }}>{titleError}</span>
          )}
        </div>
        <div>
          <Input
            placeholder="Số tiền"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            status={priceError ? "error" : ""}
          />
          {priceError && (
            <span style={{ color: "#ff4d4f", fontSize: 13 }}>{priceError}</span>
          )}
        </div>
        <Space wrap>
          <Select
            value={available ? "paid" : "unpaid"}
            onChange={(val) => setAvailable(val === "paid")}
            style={{ width: 150 }}
          >
            <Select.Option value="paid">Đã thanh toán</Select.Option>
            <Select.Option value="unpaid">Chưa thanh toán</Select.Option>
          </Select>
        </Space>
        <Button type="primary" htmlType="submit">
          Lưu
        </Button>
      </form>
    </section>
  );
}
