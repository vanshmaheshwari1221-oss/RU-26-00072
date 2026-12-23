function fillList(id, items) {
  const list = document.getElementById(id);
  items.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
}

fetch("student.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("aboutText").textContent = data.about;
    fillList("eduList", data.education);
    fillList("skillList", data.skills);
    document.getElementById("mail").textContent = "Email: " + data.email;
  })
  .catch(() => {
    document.getElementById("mail").textContent = "Open this page through GitHub Pages or a local server to load details.";
  });
