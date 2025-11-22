import React, { useState } from "react";

const API = "https://6915405684e8bd126af9399d.mockapi.io/user";

export default function AddModal({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    gender: "",
    birth: "",
  });

  // 입력값 변경 처리
  const changeInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create (POST)
  const add = () => {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      refresh(); // 목록 새로고침
      document.getElementById("addCloseBtn").click(); // modal 닫기
    });
  };

  return (
    <div className="modal fade" id="addModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title">사용자 추가</h5>
          </div>

          {/* Body */}
          <div className="modal-body">

            <input
              name="name"
              className="form-control mb-2"
              placeholder="이름"
              onChange={changeInput}
            />

            <input
              name="phone"
              className="form-control mb-2"
              placeholder="전화번호"
              onChange={changeInput}
            />

            <input
              name="gender"
              className="form-control mb-2"
              placeholder="성별"
              onChange={changeInput}
            />

            <input
              name="birth"
              type="date"
              className="form-control mb-2"
              onChange={changeInput}
            />

          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button
              id="addCloseBtn"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              닫기
            </button>

            <button className="btn btn-primary" onClick={add}>
              추가
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}