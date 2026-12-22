import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import SessionPage from "./pages/SessionPage";
import SharePage from "./pages/SharePage";
import { parseRoute } from "./utils/route";

export default function App() {
  const route = parseRoute(window.location.pathname);

  return (
    <div className="min-h-screen">
      <Header />
      {route.name === "session" && <SessionPage id={route.id} />}
      {route.name === "share" && <SharePage />}
      {route.name === "home" && <HomePage />}
    </div>
  );
}
