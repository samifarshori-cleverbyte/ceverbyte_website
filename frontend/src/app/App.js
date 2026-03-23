import { jsx as _jsx } from "react/jsx-runtime";
import { RouterProvider } from 'react-router';
import { router } from './routes.js';
export default function App() {
    return /*#__PURE__*/ _jsx(RouterProvider, {
        router: router
    });
}
