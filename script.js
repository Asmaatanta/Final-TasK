function showWelcome() {
    alert("أهلاً بيكي في صفحتي عن لغة CSS!");
    document.getElementById("welcomeMsg").innerText = "نورتي صفحتي! أتمنى تعجبك";
}
function changeColor() {
    document.body.style.backgroundColor = "#e0aaff";
}
function toggleTable() {
    var table = document.querySelector("table");
    if (table.style.display === "none") {
        table.style.display = "table";
    } else {
        table.style.display = "none";
    }
}