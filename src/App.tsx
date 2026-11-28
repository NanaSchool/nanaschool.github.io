import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { LegacyUnitRedirect } from "@/components/LegacyUnitRedirect";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SampleUserProvider } from "@/components/SampleUserProvider";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

const MentorHomePage = lazy(() =>
  import("@/pages/MentorHomePage").then((module) => ({
    default: module.MentorHomePage,
  })),
);
const MentoresPage = lazy(() =>
  import("@/pages/MentoresPage").then((module) => ({
    default: module.MentoresPage,
  })),
);
const LearnerTodayPage = lazy(() =>
  import("@/pages/TodayPage").then((module) => ({
    default: module.TodayPage,
  })),
);
const MateriasPage = lazy(() =>
  import("@/pages/mentor/MateriasPage").then((module) => ({
    default: module.MateriasPage,
  })),
);
const UnitPage = lazy(() =>
  import("@/pages/mentor/UnitPage").then((module) => ({
    default: module.UnitPage,
  })),
);
const GuidesPage = lazy(() =>
  import("@/pages/mentor/GuidesPage").then((module) => ({
    default: module.GuidesPage,
  })),
);
const SyllabusPage = lazy(() =>
  import("@/pages/mentor/SyllabusPage").then((module) => ({
    default: module.SyllabusPage,
  })),
);
const RubricPage = lazy(() =>
  import("@/pages/mentor/RubricPage").then((module) => ({
    default: module.RubricPage,
  })),
);
const MentorReviewPage = lazy(() =>
  import("@/pages/mentor/ReviewPage").then((module) => ({
    default: module.ReviewPage,
  })),
);
const LookAheadPage = lazy(() =>
  import("@/pages/LookAheadPage").then((module) => ({
    default: module.LookAheadPage,
  })),
);
const AboutPage = lazy(() =>
  import("@/pages/AboutPage").then((module) => ({ default: module.AboutPage })),
);
const ContactPage = lazy(() =>
  import("@/pages/ContactPage").then((module) => ({
    default: module.ContactPage,
  })),
);
const JournalEntryPage = lazy(() =>
  import("@/pages/JournalEntryPage").then((module) => ({
    default: module.JournalEntryPage,
  })),
);
const JournalPage = lazy(() =>
  import("@/pages/JournalPage").then((module) => ({
    default: module.JournalPage,
  })),
);
const ProgramsPage = lazy(() =>
  import("@/pages/ProgramsPage").then((module) => ({
    default: module.ProgramsPage,
  })),
);
const AdminPage = lazy(() =>
  import("@/pages/demo/AdminPage").then((module) => ({
    default: module.AdminPage,
  })),
);
const DemoHomePage = lazy(() =>
  import("@/pages/demo/DemoHomePage").then((module) => ({
    default: module.DemoHomePage,
  })),
);
const CalendarPage = lazy(() =>
  import("@/pages/demo/CalendarPage").then((module) => ({
    default: module.CalendarPage,
  })),
);
const PlannerPage = lazy(() =>
  import("@/pages/demo/PlannerPage").then((module) => ({
    default: module.PlannerPage,
  })),
);
const ReviewPage = lazy(() =>
  import("@/pages/demo/ReviewPage").then((module) => ({
    default: module.ReviewPage,
  })),
);
const SignInPage = lazy(() =>
  import("@/pages/demo/SignInPage").then((module) => ({
    default: module.SignInPage,
  })),
);
const TinkerPage = lazy(() =>
  import("@/pages/demo/TinkerPage").then((module) => ({
    default: module.TinkerPage,
  })),
);
const TodayPage = lazy(() =>
  import("@/pages/demo/TodayPage").then((module) => ({
    default: module.TodayPage,
  })),
);
const DemoLayout = lazy(() =>
  import("@/pages/demo/DemoLayout").then((module) => ({
    default: module.DemoLayout,
  })),
);

export function AppRoutes() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="today" element={<LearnerTodayPage />} />
            <Route path="mentor" element={<MentorHomePage />} />
            <Route path="mentor/materias" element={<MateriasPage />} />
            <Route path="mentor/materias/:subjectId" element={<SyllabusPage />} />
            <Route
              path="mentor/units/:id"
              element={<LegacyUnitRedirect><UnitPage /></LegacyUnitRedirect>}
            />
            <Route
              path="mentor/units/:id/guides"
              element={<LegacyUnitRedirect><GuidesPage /></LegacyUnitRedirect>}
            />
            <Route path="mentor/tinker" element={<SyllabusPage subjectId="tl" />} />
            <Route
              path="mentor/units/:id/rubric"
              element={<LegacyUnitRedirect><RubricPage /></LegacyUnitRedirect>}
            />
            <Route path="mentor/review/:id" element={<MentorReviewPage />} />
            <Route path="look-ahead" element={<LookAheadPage />} />
            <Route path="mentores" element={<MentoresPage />} />
            <Route path="tutors" element={<Navigate replace to="/mentores" />} />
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
    </Suspense>
  );
}

export default function App() {
  return (
    <SampleUserProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </SampleUserProvider>
  );
}
