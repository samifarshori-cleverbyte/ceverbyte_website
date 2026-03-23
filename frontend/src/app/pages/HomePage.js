import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
export function HomePage() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-gray-950",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsxs("main", {
                children: [
                    /*#__PURE__*/ _jsx(Hero, {}),
                    /*#__PURE__*/ _jsx(Services, {}),
                    /*#__PURE__*/ _jsx(About, {}),
                    /*#__PURE__*/ _jsx(Projects, {}),
                    /*#__PURE__*/ _jsx(Contact, {})
                ]
            }),
            /*#__PURE__*/ _jsx(Footer, {})
        ]
    });
}
