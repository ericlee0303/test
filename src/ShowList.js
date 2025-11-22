import React, { useEffect, useState } from "react";
import AddModal from "./components/Modals/AddModal";
import EditModal from "./components/Modals/EditModal";

const API = "https://6915405684e8bd126af9399d.mockapi.io/user";

export default function ShowList() {
  const [students, setStudents] = useState([]);
  const [editData, setEditData] = useState(null);

  // 1) READ (GET)
  const loadData = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setStudents(data));
  };

  useEffect(() => {
    loadData();
  }, []);

  // 2) DELETE
  const deleteData = (id) => {
    if (!window.confirm("삭제하시겠습니까?")) return;

    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(() => loadData());
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">React CRUD (Single Page)</h1>

      {/* Add Modal 버튼 */}
      <button
        className="btn btn-primary mb-3"
        data-bs-toggle="modal"
        data-bs-target="#addModal"
      >
        + 학생 추가
      </button>

      {/* Add Modal 컴포넌트 */}
      <AddModal refresh={loadData} />

      {/* Edit Modal 컴포넌트 */}
      <EditModal refresh={loadData} editData={editData} />

      {/* 데이터 목록 */}
      <table className="table table-bordered">
  <thead className="table-dark">
    <tr>
      <th>ID</th>
      <th>이름</th>
      <th>전화번호</th>
      <th>성별</th>
      <th>생일</th>
      <th>관리</th>
    </tr>
  </thead>

  <tbody>
    {students.map((stu) => (
      <tr key={stu.id}>
        <td>{stu.id}</td>
        <td>{stu.name}</td>
        <td>{stu.phone}</td>
        <td>{stu.gender}</td>
        <td>{new Date(stu.birth).toLocaleDateString()}</td>

        <td>
          <button
            className="btn btn-success btn-sm me-2"
            data-bs-toggle="modal"
            data-bs-target="#editModal"
            onClick={() => setEditData(stu)}
          >
            수정
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => deleteData(stu.id)}
          >
            삭제
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );
}