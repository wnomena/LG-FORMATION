import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { ClientDetail } from "./pages/ClientDetail";
import { Commercial } from "./pages/Commercial";
import { Invoices } from "./pages/Invoices";
import { InvoiceDetail } from "./pages/InvoiceDetail";
import { ActivationTracking } from "./pages/ActivationTracking";
import { InterventionTracking } from "./pages/InterventionTracking";
import { Moving } from "./pages/Moving";
import { Termination } from "./pages/Termination";
import { NewClient } from "./pages/NewClient";
import { CommercialGesture } from "./pages/CommercialGesture";
import { Discount } from "./pages/Discount";
import { Login } from "./pages/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: "/client/:id",
    element: (
      <ProtectedRoute>
        <ClientDetail />
      </ProtectedRoute>
    ),
  },
  {
    path: "/commercial",
    element: (
      <ProtectedRoute>
        <Commercial />
      </ProtectedRoute>
    ),
  },
  {
    path: "/invoices",
    element: (
      <ProtectedRoute>
        <Invoices />
      </ProtectedRoute>
    ),
  },
  {
    path: "/invoices/:id",
    element: (
      <ProtectedRoute>
        <InvoiceDetail />
      </ProtectedRoute>
    ),
  },
  {
    path: "/activation",
    element: (
      <ProtectedRoute>
        <ActivationTracking />
      </ProtectedRoute>
    ),
  },
  {
    path: "/interventions",
    element: (
      <ProtectedRoute>
        <InterventionTracking />
      </ProtectedRoute>
    ),
  },
  {
    path: "/moving",
    element: (
      <ProtectedRoute>
        <Moving />
      </ProtectedRoute>
    ),
  },
  {
    path: "/termination",
    element: (
      <ProtectedRoute>
        <Termination />
      </ProtectedRoute>
    ),
  },
  {
    path: "/new-client",
    element: (
      <ProtectedRoute>
        <NewClient />
      </ProtectedRoute>
    ),
  },
  {
    path: "/commercial-gesture",
    element: (
      <ProtectedRoute>
        <CommercialGesture />
      </ProtectedRoute>
    ),
  },
  {
    path: "/discount",
    element: (
      <ProtectedRoute>
        <Discount />
      </ProtectedRoute>
    ),
  },
]);
