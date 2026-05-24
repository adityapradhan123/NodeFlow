# VectorShift Frontend Technical Assessment

## Running the App

**Frontend**
```bash
cd frontend
npm i
npm start
```

**Backend**
```bash
cd backend
uvicorn main:app --reload
```

The frontend runs on `http://localhost:3000` and the backend on `http://localhost:8000`.

---

## What Was Built

### Part 1 — Node Abstraction

The four original nodes (Input, Output, LLM, Text) shared a lot of duplicated structure — border, header, handle positioning, and styling. I extracted all of that into a `BaseNode` component that accepts:

- `title` and `icon` for the header
- `nodeType` to automatically pick an accent color
- `inputs` and `outputs` arrays to declaratively define handles and their positions
- `children` for any custom content inside the node

Creating a new node now takes ~20 lines instead of ~60. Adding a new node type is as simple as writing a small component that renders `<BaseNode>` with the right props and drops custom fields inside. Shared styles and color tokens live in `nodeStyles.js` so visual changes apply everywhere at once.

#### 5 New Nodes

| Node | What it does |
|------|-------------|
| **API Request** | Configures an HTTP call with a method selector (GET/POST/PUT/PATCH/DELETE) and a URL field. Has a body input and separate response/error outputs. |
| **Filter** | Routes data down a true or false path based on a field/operator/value condition (e.g. `status equals active`). Supports operators like `contains`, `starts with`, `is empty`, etc. |
| **Prompt Template** | Combines a role selector (system/user/assistant) with a free-form template textarea. Designed to feed directly into an LLM node. |
| **Data Transform** | Applies a single stateless operation to its input — options include `uppercase`, `parse JSON`, `base64 encode`, `reverse`, `extract numbers`, and more. |
| **Note** | A comment/annotation node with no handles. Useful for labelling sections of a pipeline without affecting data flow. |

---

### Part 2 — Styling

The design uses a dark "blueprint" aesthetic that felt appropriate for a pipeline builder tool:

- **Color**: Near-black canvas (`#0A0C14`), dark card backgrounds (`#191C2A`), and a unique accent color per node type so nodes are instantly recognisable at a glance.
- **Typography**: `DM Mono` (monospace) throughout — reinforces the technical/code feel without being harsh to read.
- **Nodes**: Each node has a colored left border as its primary identity marker, a glowing status dot in the header, and subtle depth via `box-shadow`.
- **Toolbar**: Node chips mirror the accent color of the node they create, so the toolbar acts as a visual legend.
- **Edges**: Animated `smoothstep` edges make data flow direction immediately obvious.

---

### Part 3 — Text Node Logic

Two enhancements to the Text node:

1. **Auto-resize** — the textarea grows in height as the user types by reading `scrollHeight` on every change. Width is capped with `maxWidth` to keep nodes from growing too wide.

2. **Dynamic variable handles** — the input is scanned on every keystroke with the regex `/\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g`. Each unique valid JavaScript variable name found gets a corresponding `target` Handle on the left side of the node, labeled with the variable name. Duplicate variables produce only one handle. Handles are spaced evenly and update in real time as the user edits the text.

---

### Part 4 — Backend Integration

The Submit button reads `nodes` and `edges` directly from the Zustand store and POSTs them as JSON to `/pipelines/parse`.

The FastAPI endpoint was updated to:
- Accept a JSON body (`nodes` and `edges` arrays) via a Pydantic model
- Return `{ num_nodes, num_edges, is_dag }`
- Detect cycles using a DFS-based algorithm with a recursion stack — if any back edge is found the graph is not a DAG

CORS middleware was added so the React dev server on port 3000 can communicate with the API on port 8000. The frontend displays the result in a `window.alert` with a human-readable summary.
