const by = (id) => document.getElementById(id);
let rows, selected;
const manager = () => by("role").selectedIndex === 1;
function progress(step) {
  document.querySelectorAll(".steps li").forEach((item, i) => {
    item.classList.toggle("past", i < step);
    if (i === step) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
}
function render(message = "") {
  progress(["Returned", "Submitted", "Approved"].indexOf(rows[0].state));
  by("records").replaceChildren();
  rows.forEach((r, i) => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML =
      "<div><b>" +
      r.title +
      "</b><br>" +
      r.count +
      " attending · Revision " +
      r.rev +
      '</div><span class="pill ' +
      (r.state === "Approved" ? "done" : "") +
      '">' +
      r.state +
      "</span><button>Open</button>";
    const button = row.querySelector("button");
    button.setAttribute("aria-label", "Open " + r.title);
    button.onclick = () => show(i);
    by("records").append(row);
  });
  by("notice").textContent = message;
  by("report").hidden = !manager();
  by("results").hidden = true;
}
function reset() {
  rows = [
    {
      title: "Group session",
      count: 18,
      state: "Returned",
      rev: 1,
      note: "Practiced listening in pairs.",
    },
    {
      title: "Mentor check-in",
      count: 1,
      state: "Submitted",
      rev: 1,
      note: "Reviewed the weekly plan.",
    },
    {
      title: "Skills workshop",
      count: 9,
      state: "Approved",
      rev: 2,
      note: "Practiced setting goals.",
    },
  ];
  by("role").selectedIndex = 0;
  render();
}
function ids() {
  by("qty").textContent = by("size").value;
  by("ids").replaceChildren();
  for (let i = 1; i <= Number(by("size").value); i++) {
    const tag = document.createElement("span");
    tag.textContent = "DEMO-" + String(i).padStart(3, "0") + " ";
    by("ids").append(tag);
  }
}
function show(i) {
  selected = rows[i];
  const edit = !manager() && selected.state === "Returned";
  const approve = manager() && selected.state === "Submitted";
  by("heading").textContent = selected.title;
  by("meta").textContent = selected.state + " · Revision " + selected.rev;
  by("review").textContent =
    selected.state === "Returned"
      ? "Reviewer request · Confirm attendance and add the next activity."
      : "";
  by("size").value = selected.count;
  by("note").value = selected.note;
  by("size").disabled = by("note").readOnly = !edit;
  by("action").hidden = !(edit || approve);
  by("action").textContent = edit ? "Submit correction" : "Approve";
  by("action").disabled = edit;
  by("editor").querySelector("details").open = false;
  ids();
  by("modal").showModal();
}
by("editor").oninput = () => {
  ids();
  const note = by("note").value.trim();
  by("action").disabled = !manager() && (!note || note === selected.note);
};
by("editor").onsubmit = (e) => {
  e.preventDefault();
  if (by("action").hidden || by("action").disabled) return;
  if (manager()) selected.state = "Approved";
  else {
    selected.count = Number(by("size").value);
    selected.note = by("note").value.trim();
    selected.state = "Submitted";
    selected.rev++;
  }
  by("modal").close();
  render(
    manager()
      ? "Record approved. Generate a summary below."
      : "Submitted. Switch to Manager to review the correction.",
  );
};
by("close").onclick = () => by("modal").close();
by("role").onchange = () =>
  render(
    manager() && rows[0].state === "Returned"
      ? "Switch to Staff to correct the returned record first."
      : "",
  );
by("reset").onclick = reset;
by("report").onclick = () => {
  const approved = rows.filter((r) => r.state === "Approved");
  by("results").hidden = false;
  if (rows[0].state === "Approved") progress(3);
  by("results").textContent =
    approved.length +
    " of " +
    rows.length +
    " records approved · " +
    approved.reduce((n, r) => n + r.count, 0) +
    " attendance entries across approved sessions. Repeat attendance counts separately.";
};
reset();
