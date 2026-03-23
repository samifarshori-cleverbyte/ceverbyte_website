import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import App from "./app/App.js";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import "./styles/index.css";
createRoot(document.getElementById("root")).render(/*#__PURE__*/ _jsx(Provider, {
	store: store,
	children: /*#__PURE__*/ _jsx(App, {})
}));
