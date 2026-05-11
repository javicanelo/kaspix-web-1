import { useEffect } from 'react';
import About from './pages/About.jsx';
import Agent from './pages/Agent.jsx';
import Applications from './pages/Applications.jsx';
import Technology from './pages/Technology.jsx';
import AboutKaspix from './pages/AboutKaspix.jsx';
import Home from './pages/Home.jsx';
import PrintPage from './pages/PrintPage.jsx';

const routes = {
  "/": { Component: Home, title: "Kaspix \u2014 Physical AI Infrastructure", description: "" },
  "/index.html": { Component: Home, title: "Kaspix \u2014 Physical AI Infrastructure", description: "" },
  "/index-print.html": { Component: PrintPage, title: "Kaspix \u2014 Physical AI Infrastructure", description: "" },
  "/applications.html": { Component: Applications, title: "Kaspix \u2014 Applications", description: "Built for the products digital AI cannot reach. Three industries where Kaspix is changing what physical products can do." },
  "/about.html": { Component: About, title: "Kaspix \u2014 About", description: "The team building the foundation layer for physical AI. Spanning AI, hardware, physics, materials, manufacturing, and global ecosystem building \u2014 compiled into a single mission." },
  "/technology.html": { Component: Technology, title: "Kaspix \u2014 Technology", description: "The mathematical framework for physical AI. Five commitments. One closure theorem. One compiled object \u2014 model and circuit, the same." },
  "/agent.html": { Component: Agent, title: "Kaspix \u2014 Agent", description: "The Kaspix Agent: from idea to analog AI circuits. Describe what your product needs, receive a manufacturable circuit design, bill of materials, and benefit simulations." },
  "/About Kaspix.html": { Component: AboutKaspix, title: "About Kaspix \u2014 Leadership Team", description: "" },
  "/About%20Kaspix.html": { Component: AboutKaspix, title: "About Kaspix \u2014 Leadership Team", description: "" }
};

function getRoute() {
  const rawPath = window.location.pathname || '/';
  const decodedPath = decodeURIComponent(rawPath);
  return routes[rawPath] || routes[decodedPath] || routes['/'];
}

export default function App() {
  const route = getRoute();
  const { Component, title, description } = route;

  useEffect(() => {
    document.title = title || 'Kaspix';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  }, [title, description]);

  return <Component />;
}
