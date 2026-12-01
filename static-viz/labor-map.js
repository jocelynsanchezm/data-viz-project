const laborMap = document.querySelector("#labor-map");

function initializeLaborMap() {
  let svg;

  try {
    svg = laborMap.contentDocument;
  } catch {
    return;
  }

  const paths = svg?.querySelectorAll('path[aria-label*="State: "]');
  if (!paths?.length || document.querySelector("#map-state-popup")) return;

  const popup = document.createElement("div");
  popup.id = "map-state-popup";
  popup.hidden = true;
  popup.setAttribute("aria-hidden", "true");

  Object.assign(popup.style, {
    position: "fixed",
    zIndex: "1000",
    pointerEvents: "none",
    maxWidth: "calc(100vw - 16px)",
    padding: "10px 13px",
    background: "#fff",
    color: "#252032",
    border: "1px solid #ddd5e6",
    borderRadius: "8px",
    boxShadow: "0 4px 14px rgb(0 0 0 / 18%)",
    font: "14px/1.5 system-ui, sans-serif"
  });

  const title = document.createElement("strong");
  const rows = ["Women", "Men", "Gap (women − men)"].map(label => {
    const row = document.createElement("div");
    const value = document.createElement("span");
    row.append(`${label}: `, value);
    popup.append(row);
    return value;
  });

  popup.prepend(title);
  document.body.append(popup);

  let activePath;

  function hidePopup() {
    popup.hidden = true;
    activePath?.removeAttribute("data-map-active");
    activePath = undefined;
  }

  function showPopup(path, data, point) {
    activePath?.removeAttribute("data-map-active");
    activePath = path;
    path.setAttribute("data-map-active", "");

    title.textContent = data.name;
    rows[0].textContent = `${data.women}%`;
    rows[1].textContent = `${data.men}%`;
    rows[2].textContent = `${data.gap} pp`;
    popup.hidden = false;

    const map = laborMap.getBoundingClientRect();
    const state = path.getBoundingClientRect();
    const x = map.left + (point?.clientX ?? state.right);
    const y = map.top + (point?.clientY ?? state.top);
    const width = popup.offsetWidth;
    const height = popup.offsetHeight;

    const left = x + 12 + width <= window.innerWidth - 8
      ? x + 12
      : x - width - 12;

    popup.style.left = `${Math.max(8, left)}px`;
    popup.style.top = `${Math.max(8, Math.min(
      y + 12, window.innerHeight - height - 8
    ))}px`;
  }

  const style = svg.createElementNS("http://www.w3.org/2000/svg", "style");
  style.textContent = `
    path[data-map-state] { cursor: pointer; }
    path[data-map-active], path[data-map-state]:focus-visible {
      stroke: #252032;
      stroke-width: 2px;
    }
  `;
  svg.documentElement.append(style);

  for (const path of paths) {
    const match = path.getAttribute("aria-label").match(
      /State: (.*?); Women \(%\): ([\d.]+); Men \(%\): ([\d.]+); Gap \(pp\): ([−-]?[\d.]+)/
    );
    if (!match) continue;

    const [, name, women, men, gap] = match;
    const data = { name, women, men, gap: gap.replace("-", "−") };

    path.setAttribute("data-map-state", "");
    path.setAttribute("tabindex", "0");
    path.setAttribute("aria-label",
      `${name}. Women ${women} percent. Men ${men} percent. ` +
      `Gap, women minus men: ${data.gap} percentage points.`
    );

    path.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") showPopup(path, data, event);
    });
    path.addEventListener("pointerleave", () => {
      if (activePath === path) hidePopup();
    });
    path.addEventListener("click", event => showPopup(path, data, event));
    path.addEventListener("focus", () => showPopup(path, data));
    path.addEventListener("blur", () => {
      if (activePath === path) hidePopup();
    });
  }

  svg.addEventListener("keydown", event => {
    if (event.key === "Escape") hidePopup();
  });
  window.addEventListener("scroll", hidePopup, { passive: true });
  window.addEventListener("resize", hidePopup);
}

if (laborMap) {
  laborMap.addEventListener("load", initializeLaborMap);
  initializeLaborMap();
}