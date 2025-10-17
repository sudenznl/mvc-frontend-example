export function renderTable(users) {
  const table = document.getElementById("table-body");
  table.innerHTML = "";

  users.forEach(user => {
    const row = `
      <tr>
        <td>${user.name}</td>
        <td>${user.surname}</td>
        <td>${user.age}</td>
        <td>${user.city}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}
