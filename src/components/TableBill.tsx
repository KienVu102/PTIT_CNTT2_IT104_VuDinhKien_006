import { useState } from "react";
import { Button, Space, Table, Tag, Modal } from "antd";
import type { TableProps } from "antd";

type Bill = {
  uid: string;
  title: string;
  cost: number;
  available: boolean;
};

interface TableBillProps {
  bills: Bill[];
  onChange: (list: Bill[]) => void;
}

export default function TableProduct({ bills, onChange }: TableBillProps) {
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<Bill | null>(null);

  const toggleStock = (id: string) => {
    const updated = bills.map((p) =>
      p.uid === id ? { ...p, available: !p.available } : p
    );
    onChange(updated);
  };

  const confirmRemove = () => {
    if (selected) {
      const filtered = bills.filter((p) => p.uid !== selected.uid);
      onChange(filtered);
    }
    setShowModal(false);
    setSelected(null);
  };

  const cancelRemove = () => {
    setShowModal(false);
    setSelected(null);
  };

  const requestRemove = (id: string) => {
    const found = bills.find((p) => p.uid === id);
    if (found) {
      setSelected(found);
      setShowModal(true);
    }
  };

  const columns: TableProps<Bill>["columns"] = [
    {
      title: "Tên chủ hộ",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Số tiền (VNĐ)",
      dataIndex: "cost",
      key: "cost",
      render: (val) => (
        <span style={{ color: "green", fontWeight: 500 }}>
          {val.toLocaleString("vi-VN")} đ
        </span>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "available",
      key: "status",
      render: (flag) => (
        <Tag color={flag ? "green" : "red"}>
          {flag ? "Đã thanh toán" : "Chưa thanh toán"}
        </Tag>
      ),
    },
    {
      title: "Hành động",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button onClick={() => toggleStock(record.uid)}>Sửa</Button>
          <Button danger onClick={() => requestRemove(record.uid)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <section>
      <h3>Danh sách hóa đơn</h3>
      <Table<Bill> rowKey="uid" columns={columns} dataSource={bills} />

      <Modal
        title="Xác nhận xóa"
        open={showModal}
        onOk={confirmRemove}
        onCancel={cancelRemove}
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        <p>
          Bạn có chắc muốn xóa hóa đơn của chủ hộ{" "}
          <strong>{selected?.title}</strong> không?
        </p>
      </Modal>
    </section>
  );
}
