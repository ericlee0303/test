import React, { useEffect, useState } from "react";
const API = "https://6915405684e8bd126af9399d.mockapi.io/user";

export default function EditModal({ refresh, editData }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    major: "",
    grade: "",
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const changeInput = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const update = () => {
    fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      refresh();
      document.getElementById("editCloseBtn").click();
    });
  };

  return (
    <div className="modal fade" id="editModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header"><h5>학생 수정</h5></div>

          <div className="modal-body">
            <input name="name" value={form.name} className="form-control mb-2" onChange={changeInput}/>
            <input name="age" value={form.age} className="form-control mb-2" onChange={changeInput}/>
            <input name="major" value={form.major} className="form-control mb-2" onChange={changeInput}/>
            <input name="grade" value={form.grade} className="form-control mb-2" onChange={changeInput}/>
          </div>

          <div className="modal-footer">
            <button id="editCloseBtn" className="btn btn-secondary" data-bs-dismiss="modal">닫기</button>
            <button className="btn btn-success" onClick={update}>저장</button>
          </div>
        </div>
      </div>
    </div>
  );
}