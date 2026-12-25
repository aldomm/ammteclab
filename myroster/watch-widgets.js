(() => {
  const preview = document.querySelector(".ww-demo");
  if (!preview) return;

  // Fixed examples keep both displays on the same Hong Kong / Taipei timeline.
  const examples = {
    report: {
      now: "07:15", phase: "RPT", event: "Report", remaining: "1h 15m",
      local: "08:30", utc: "00:30Z", observed: "23:00Z",
      summary: "At 07:15 in Hong Kong, you have 1 hour 15 minutes until report at 08:30 (00:30 UTC)."
    },
    departure: {
      now: "09:17", phase: "DEP", event: "Departure", remaining: "28m",
      local: "09:45", utc: "01:45Z", observed: "01:00Z",
      summary: "After report, the countdown switches to departure. At 09:17, you have 28 minutes until departure at 09:45 (01:45 UTC)."
    },
    arrival: {
      now: "10:48", phase: "ARR", event: "Arrival", remaining: "42m",
      local: "11:30", utc: "03:30Z", observed: "01:30Z", saved: " · Saved",
      summary: "At 10:48, you have 42 minutes until scheduled arrival in Taipei. The widget keeps the last forecast saved before departure."
    },
    standby: {
      now: "13:55", phase: "END", event: "End", remaining: "2h 5m",
      local: "16:00", utc: "08:00Z", code: "SBY", route: "HKG",
      summary: "Standby has started. At 13:55, you have 2 hours 5 minutes until the duty ends in Hong Kong at 16:00."
    }
  };

  const controls = preview.querySelector(".ww-controls");
  function showExample() {
    const selected = controls.querySelector("input:checked").value;
    const values = {code: "UO123", route: "HKG–TPE", observed: "", saved: "", ...examples[selected]};
    preview.querySelector(".ww-flight").hidden = selected === "standby";
    preview.querySelector(".ww-ground").hidden = selected !== "standby";
    for (const field of preview.querySelectorAll("[data-ww]")) {
      field.textContent = values[field.dataset.ww];
    }
  }
  controls.addEventListener("change", showExample);
  showExample();
  controls.hidden = false;
})();
