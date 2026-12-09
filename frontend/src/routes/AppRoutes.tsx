import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Loading from "../../../components/Loading";
import RouteMetadata from "./RouteMetadata";

const HomePage = lazy(() => import("../../../app/page"));
const ActivityPage = lazy(() => import("../../../app/about/activity/page"));
const MissionPage = lazy(() => import("../../../app/about/mission/page"));
const TeamPage = lazy(() => import("../../../app/about/team/page"));
const AdminRegistrationsPage = lazy(
  () => import("../../../app/admin/registrations/page"),
);
const AdminFilesPage = lazy(() => import("../../../app/admin/view-files/page"));
const AdminUsersPage = lazy(() => import("../../../app/admin/view-users/page"));
const CategoriesPage = lazy(() => import("../../../app/categories/page"));
const ContactPage = lazy(() => import("../../../app/contact/page"));
const DashboardPage = lazy(() => import("../../../app/dashboard/page"));
const Submission1Page = lazy(
  () => import("../../../app/dashboard/(submissions)/submission1/page"),
);
const Submission2Page = lazy(
  () => import("../../../app/dashboard/(submissions)/submission2/page"),
);
const Submission3Page = lazy(
  () => import("../../../app/dashboard/(submissions)/submission3/page"),
);
const ProfilePage = lazy(() => import("../../../app/dashboard/profile/page"));
const SettingsPage = lazy(() => import("../../../app/dashboard/settings/page"));
const DocumentsPage = lazy(() => import("../../../app/documents/page"));
const GHCOnePage = lazy(() => import("../../../app/events/ghc1.0/page"));
const LectureSeriesPage = lazy(
  () => import("../../../app/events/lecture-series/page"),
);
const FetchUidPage = lazy(() => import("../../../app/fetchuid/page"));
const Gallery2025Page = lazy(() => import("../../../app/gallery/ghc-2025/page"));
const Gallery2026Page = lazy(() => import("../../../app/gallery/ghc-2026/page"));
const LoginPage = lazy(() => import("../../../app/login/page"));
const SignupPage = lazy(() => import("../../../app/signup/page"));

const routeEntries = [
  { path: "/", Component: HomePage },
  { path: "/about/activity", Component: ActivityPage },
  { path: "/about/mission", Component: MissionPage },
  { path: "/about/team", Component: TeamPage },
  { path: "/admin/registrations", Component: AdminRegistrationsPage },
  { path: "/admin/view-files", Component: AdminFilesPage },
  { path: "/admin/view-users", Component: AdminUsersPage },
  { path: "/categories", Component: CategoriesPage },
  { path: "/contact", Component: ContactPage },
  { path: "/dashboard", Component: DashboardPage },
  { path: "/dashboard/submission1", Component: Submission1Page },
  { path: "/dashboard/submission2", Component: Submission2Page },
  { path: "/dashboard/submission3", Component: Submission3Page },
  { path: "/dashboard/profile", Component: ProfilePage },
  { path: "/dashboard/settings", Component: SettingsPage },
  { path: "/documents", Component: DocumentsPage },
  { path: "/events/ghc1.0", Component: GHCOnePage },
  { path: "/events/lecture-series", Component: LectureSeriesPage },
  { path: "/fetchuid", Component: FetchUidPage },
  { path: "/gallery/ghc-2025", Component: Gallery2025Page },
  { path: "/gallery/ghc-2026", Component: Gallery2026Page },
  { path: "/login", Component: LoginPage },
  { path: "/signup", Component: SignupPage },
];

function RouteView({
  pathname,
  Component,
}: {
  pathname: string;
  Component: React.ElementType;
}) {
  return (
    <>
      <RouteMetadata pathname={pathname} />
      <Component />
    </>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-2xl">404 - Page Not Found</h1>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {routeEntries.map(({ path, Component }) => (
          <Route
            key={path}
            path={path}
            element={<RouteView pathname={path} Component={Component} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
