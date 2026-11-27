import { BrowserRouter, Route, Routes } from "react-router";
import { SiteLayout } from "./components/layout/SiteLayout.tsx";
import { AboutPage } from "./pages/AboutPage.tsx";
import { ContactPage } from "./pages/ContactPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { JournalPage } from "./pages/JournalPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { ProgramsPage } from "./pages/ProgramsPage.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="programs" element={<ProgramsPage />} />
          <Route path="journal" element={<JournalPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
