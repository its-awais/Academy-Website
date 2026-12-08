
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "@/component/layout/PublicLayout";
import DashboardLayout from "@/component/layout/DashboardLayout";
import { ProtectedRoute, RequirePermission } from "@/features/auth/guards";
import { Spinner } from "@/component/common/Spinner";

const HomePage = lazy(() => import("@/features/public/HomePage"));
const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const DashboardPage = lazy(() => import("@/features/dashboard/DashboardPage"));
const UsersPage = lazy(() => import("@/features/users/UsersPage"));
const ChangePasswordPage = lazy(() => import("@/features/auth/ChangePasswordPage"));

const lazyEl = (el: React.ReactNode) => (
  <Suspense fallback={<Spinner />}>{el}</Suspense>
);

export const routes = [
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: lazyEl(<HomePage />) },

      {
        path: "/admin/login",
        element: lazyEl(<LoginPage portal="admin" />),
      },

      {
        path: "/staff/login",
        element: lazyEl(<LoginPage portal="staff" />),
      },
    ],
  },

  {
    path: "/app",
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: lazyEl(<DashboardPage />) },

          {
            path: "users",
            element: lazyEl(
              <RequirePermission permission="users:manage">
                <UsersPage />
              </RequirePermission>
            ),
          },

          {
            path: "change-password",
            element: lazyEl(<ChangePasswordPage />),
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <div className="p-10 text-center">Page not found</div>,
  },
];

export const router = createBrowserRouter(routes);
