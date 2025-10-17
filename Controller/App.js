import { model } from "../Model/Model.js";
import { renderTable } from "../View/View.js";

const form = document.getElementById("user-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const age = document.getElementById("age").value;
  const city = document.getElementById("city").value;

  model.addUser({ name, surname, age, city });

  renderTable(model.getUsers());

  form.reset();
});


// Kullanıcı oluşturma :
function kullanici_olustur() {
  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const age = document.getElementById("age").value;
  const city = document.getElementById("city").value;

  model.addUser({ name, surname, age, city }); 
}                                                                                                             

  renderTable(model.getUsers());    