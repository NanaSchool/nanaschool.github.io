import { BrowserRouter, Route, Routes } from "react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { JournalEntryPage } from "@/pages/JournalEntryPage";
import { JournalPage } from "@/pages/JournalPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProgramsPage } from "@/pages/ProgramsPage";
import { AdminPage } from "@/pages/demo/AdminPage";
import { DemoHomePage } from "@/pages/demo/DemoHomePage";
import { DemoLayout } from "@/pages/demo/DemoLayout";
import { CalendarPage } from "@/pages/demo/CalendarPage";
import { PlannerPage } from "@/pages/demo/PlannerPage";
import { ReviewPage } from "@/pages/demo/ReviewPage";
import { SignInPage } from "@/pages/demo/SignInPage";
import { TinkerPage } from "@/pages/demo/TinkerPage";
import { TodayPage } from "@/pages/demo/TodayPage";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="programs" element={<ProgramsPage />} />
            <Route path="journal" element={<JournalPage />} />
            <Route path="journal/:slug" element={<JournalEntryPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="demo" element={<DemoLayout />}>
              <Route index element={<DemoHomePage />} />
              <Route path="planner" element={<PlannerPage />} />
              <Route path="today" element={<TodayPage />} />
              <Route path="tinker" element={<TinkerPage />} />
              <Route path="review" element={<ReviewPage />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="admin" element={<AdminPage />} />
              <Route path="sign-in" element={<SignInPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
