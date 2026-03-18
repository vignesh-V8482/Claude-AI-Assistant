// Claude AI Assistant — Penpot Plugin
// Bridges Penpot design context with Claude AI chat UI

penpot.ui.open("Claude AI Assistant", "", {
  width: 380,
  height: 620,
});

// ── Send current selection context to UI whenever selection changes ──────────
function sendSelectionContext() {
  const selection = penpot.selection;

  if (!selection || selection.length === 0) {
    penpot.ui.sendMessage({
      type: "context-update",
      context: null,
    });
    return;
  }

  const items = selection.map((item) => {
    const base = {
      name: item.name,
      type: item.type,
      width: item.width ? Math.round(item.width) : null,
      height: item.height ? Math.round(item.height) : null,
      x: item.x ? Math.round(item.x) : null,
      y: item.y ? Math.round(item.y) : null,
    };

    // Extra frame info
    if (item.type === "frame") {
      base.clipContent = item.clipContent;
      base.scrollDirection = item.scrollDirection || "none";
      base.childCount = item.children ? item.children.length : 0;
      base.fills = item.fills;
      base.flexDirection = item.flexDirection;
    }

    return base;
  });

  penpot.ui.sendMessage({
    type: "context-update",
    context: {
      selectionCount: selection.length,
      items,
      pageName: penpot.currentPage ? penpot.currentPage.name : "unknown",
    },
  });
}

// ── Listen to selection changes ──────────────────────────────────────────────
penpot.on("selectionchange", sendSelectionContext);

// ── Handle messages from the UI ──────────────────────────────────────────────
window.addEventListener("message", async (event) => {
  const msg = event.data;

  if (msg.type === "get-context") {
    sendSelectionContext();
  }

  if (msg.type === "get-page-summary") {
    try {
      const page = penpot.currentPage;
      const children = page ? (page.children || []) : [];
      penpot.ui.sendMessage({
        type: "page-summary",
        summary: {
          pageName: page ? page.name : "unknown",
          totalLayers: children.length,
          frames: children
            .filter((c) => c.type === "frame")
            .map((f) => ({
              name: f.name,
              width: Math.round(f.width),
              height: Math.round(f.height),
              children: f.children ? f.children.length : 0,
            })),
        },
      });
    } catch (e) {
      penpot.ui.sendMessage({ type: "page-summary", summary: null });
    }
  }
});

// Send initial context on load
sendSelectionContext();
