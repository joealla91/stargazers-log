const list = document.querySelector("#starred");
const status = document.querySelector("#load-status");

if (!list || !status) {
  throw new Error("Required starred repository elements are missing.");
}

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load starred repositories (${response.status}).`);
    }

    return response.json();
  })
  .then((events) => {
    if (
      !Array.isArray(events) ||
      !events.every(
        (event) =>
          event &&
          typeof event.name === "string" &&
          typeof event.starred === "string",
      )
    ) {
      throw new Error("Starred repositories data has an invalid format.");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent = events.length
      ? `Loaded ${events.length} starred repositories.`
      : "No starred repositories found.";
  })
  .catch((error) => {
    console.error("Could not load starred repositories.", error);
    status.textContent =
      "Could not load starred repositories. Please try again later.";
  });
