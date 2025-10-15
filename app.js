async function loadAmiibos() {
  const list = document.getElementById("list");

  try {
    const res = await fetch("https://www.amiiboapi.com/api/amiibo/");
    const data = await res.json();
    const amiibos = data.amiibo;

    list.innerHTML = ""; // Remove <li>Loading...</li>
    for (const item of amiibos) {
      //console.log (item);
      const li = document.createElement("li");
      li.textContent = item.name;
      list.appendChild(li);
    }
  } catch (err) {
    console.error(err);
    document.body.textContent = "Failed to load";
  }
}

loadAmiibos();