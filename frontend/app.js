document.getElementById("btn").addEventListener("click", async () => {
  try {
    // ВАЖНО: относительный путь через nginx proxy, не localhost и не backend:5000!
    const res = await fetch("/api/hello");
    const data = await res.json();
    document.getElementById("out").textContent = JSON.stringify(data, null, 2);
  } catch (e) {
    document.getElementById("out").textContent = "Error: " + e.message;
  }
});
