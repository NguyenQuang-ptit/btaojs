const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    // lấy dữ liệu input
    const task = taskInput.value;

    // kiểm tra rỗng
    if(task === ""){
        alert("Vui lòng nhập công việc");
        return;
    }

    // tạo thẻ li
    const li = document.createElement("li");

    // thêm nội dung
    li.innerText = task;

    // thêm vào danh sách
    taskList.appendChild(li);

    // xóa input
    taskInput.value = "";
});