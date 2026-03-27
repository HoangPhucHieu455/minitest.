let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editingId = null;

let tableBody = document.getElementById("tableBody");
let searchInput = document.getElementById("searchInput");

let inputName = document.getElementById("inputName");
let inputDob = document.getElementById("inputDob");
let inputEmail = document.getElementById("inputEmail");
let inputAddress = document.getElementById("inputAddress");
let btnSubmit = document.getElementById("btnSubmit");
let formTitle = document.getElementById("formTitle");

function saveData() {
  localStorage.setItem("employees", JSON.stringify(employees));
}

function formatDate(dateStr) {
  let d = new Date(dateStr);
  let day = String(d.getDate()).padStart(2, "0");
  let month = String(d.getMonth() + 1).padStart(2, "0");
  let year = d.getFullYear();
  return day + "/" + month + "/" + year;
}

function validate(name, dob, email, id = null) {
  if (!name) {
    alert("Tên không được để trống");
    return false;
  }

  if (!dob) {
    alert("Ngày sinh không được để trống");
    return false;
  }

  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    alert("Email phải có @ và dấu chấm");
    return false;
  }

  let isDuplicate = employees.some(function (e) {
    return e.email === email && e.id !== id;
  });

  if (isDuplicate) {
    alert("Email đã tồn tại");
    return false;
  }

  return true;
}

function render() {
  let keyword = searchInput.value.toLowerCase();

  let data = employees.filter(function (e) {
    return (
      e.name.toLowerCase().includes(keyword) ||
      e.email.toLowerCase().includes(keyword)
    );
  });

  if (data.length === 0) {
    tableBody.innerHTML =
      "<tr><td colspan='6' style='text-align:center'>Không có dữ liệu</td></tr>";
    return;
  }

  tableBody.innerHTML = data
    .map(function (e, i) {
      return `
        <tr>
          <td>${i + 1}</td>
          <td>${e.name}</td>
          <td>${e.dob}</td>
          <td>${e.email}</td>
          <td>${e.address || ""}</td>
          <td>
            <button onclick="editEmployee(${e.id})">Sửa</button>
            <button onclick="deleteEmployee(${e.id})">Xóa</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

btnSubmit.onclick = function () {
  let name = inputName.value.trim();
  let dobRaw = inputDob.value;
  let email = inputEmail.value.trim();
  let address = inputAddress.value.trim();

  if (!validate(name, dobRaw, email, editingId)) return;

  let dob = formatDate(dobRaw);

  if (editingId) {
    let emp = employees.find(function (e) {
      return e.id === editingId;
    });

    emp.name = name;
    emp.dob = dob;
    emp.email = email;
    emp.address = address;

    alert("Cập nhật thành công!");

    editingId = null;
    btnSubmit.innerText = "Thêm nhân viên";
    formTitle.innerText = "Thêm nhân viên mới";
  } else {
    let newEmp = {
      id: employees.length ? employees[employees.length - 1].id + 1 : 1,
      name: name,
      dob: dob,
      email: email,
      address: address,
    };

    employees.push(newEmp);
    alert("Thêm thành công!");
  }

  saveData();
  resetForm();
  render();
};

function editEmployee(id) {
  let emp = employees.find(function (e) {
    return e.id === id;
  });

  inputName.value = emp.name;
  inputEmail.value = emp.email;
  inputAddress.value = emp.address;

  let parts = emp.dob.split("/");
  inputDob.value = parts[2] + "-" + parts[1] + "-" + parts[0];

  editingId = id;

  btnSubmit.innerText = "Lưu";
  formTitle.innerText = "Cập nhật nhân viên";
}

function deleteEmployee(id) {
  let emp = employees.find(function (e) {
    return e.id === id;
  });

  if (!confirm("Xóa " + emp.name + "?")) return;

  employees = employees.filter(function (e) {
    return e.id !== id;
  });

  saveData();
  alert("Xóa thành công ");
  render();
}

function resetForm() {
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";
}

searchInput.oninput = function () {
  render();
};

render();