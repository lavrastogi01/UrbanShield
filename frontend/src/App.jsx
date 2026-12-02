import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const Login = lazy(() => import("./pages/auth/Login"));
const Signup = lazy(() => import("./pages/auth/Signup"));
const CitizenDashboard = lazy(() => import("./pages/citizen/CitizenDashboard"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const UnitDashboard = lazy(() => import("./pages/unit/UnitDashboard"));
const TrackIncident = lazy(() => import("./pages/citizen/TrackIncident"));
const ReportIncident = lazy(() => import("./pages/citizen/ReportIncident"));
const MyIncidents = lazy(() => import("./pages/citizen/MyIncidents"));
const AdminIncidents = lazy(() => import("./pages/admin/AdminIncidents"));
const AdminUnits = lazy(() => import("./pages/admin/AdminUnits"));
const CreateUnit = lazy(() => import("./pages/admin/CreateUnit"));
const UnitLogin = lazy(() => import("./pages/unit/UnitLogin"));

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
          Loading UrbanShield...
        </div>
      }
    >
    <Routes>
    
      <Route
        path="/"
        element={<LandingPage />}
      />
      <Route
        path="/unit/login"
        element={<UnitLogin />}
      />
      <Route
        path="/login"
        element={<Login />}
      />
      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/citizen/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={["citizen"]}
          >
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/citizen/report"
        element={
          <ProtectedRoute
            allowedRoles={["citizen"]}
          >
            <ReportIncident />
          </ProtectedRoute>
        }
      />
      <Route
        path="/citizen/my-incidents"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <MyIncidents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/citizen/track"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <TrackIncident />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={["admin"]}
          >
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/incidents"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminIncidents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/units"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminUnits />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/create-unit"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <CreateUnit />
          </ProtectedRoute>
        }
      />

      <Route
        path="/unit/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={["unit"]}
          >
            <UnitDashboard />
          </ProtectedRoute>
        }
      />

    </Routes>
    </Suspense>
  );
}
export default App;