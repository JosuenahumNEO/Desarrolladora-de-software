import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollManager from './components/ScrollManager';
import RequireAuth, { PantallaCarga, SoloInvitados } from './components/RequireAuth';
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import AppLayout from './layouts/AppLayout';
import SettingsLayout from './layouts/SettingsLayout';
import Home from './pages/public/Home';
import NotFound from './pages/NotFound';

// Las zonas privadas y secundarias se cargan bajo demanda.
const Sistema = lazy(() => import('./pages/public/Sistema'));
const Conocenos = lazy(() => import('./pages/public/Conocenos'));
const Solicitud = lazy(() => import('./pages/public/Solicitud'));
const Legal = lazy(() => import('./pages/public/Legal'));
const Login = lazy(() => import('./pages/auth/Login'));
const Registro = lazy(() => import('./pages/auth/Registro'));
const ClienteHome = lazy(() => import('./pages/app/ClienteHome'));
const AdminHome = lazy(() => import('./pages/app/AdminHome'));
const SuperadminHome = lazy(() => import('./pages/app/SuperadminHome'));
const Chat = lazy(() => import('./pages/app/Chat'));
const SettingsIndex = lazy(() => import('./pages/settings/SettingsIndex'));
const Cuenta = lazy(() => import('./pages/settings/Cuenta'));
const Seguridad = lazy(() => import('./pages/settings/Seguridad'));
const Apariencia = lazy(() => import('./pages/settings/Apariencia'));
const Accesibilidad = lazy(() => import('./pages/settings/Accesibilidad'));
const Idioma = lazy(() => import('./pages/settings/Idioma'));
const Notificaciones = lazy(() => import('./pages/settings/Notificaciones'));
const Privacidad = lazy(() => import('./pages/settings/Privacidad'));
const Datos = lazy(() => import('./pages/settings/Datos'));

export default function App() {
  return (
    <>
      <ScrollManager />
      <Suspense fallback={<PantallaCarga />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="sistemas/:slug" element={<Sistema />} />
            <Route path="conocenos" element={<Conocenos />} />
            <Route path="solicitud" element={<Solicitud />} />
            <Route path="legal/terminos" element={<Legal doc="terminos" />} />
            <Route path="legal/privacidad" element={<Legal doc="privacidad" />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route element={<SoloInvitados />}>
            <Route element={<AuthLayout />}>
              <Route path="login" element={<Login />} />
              <Route path="registro" element={<Registro />} />
            </Route>
          </Route>

          <Route element={<RequireAuth />}>
            <Route element={<AppLayout />}>
              <Route element={<RequireAuth roles={['usuario']} />}>
                <Route path="cliente" element={<ClienteHome />} />
              </Route>
              <Route element={<RequireAuth roles={['admin']} />}>
                <Route path="admin" element={<AdminHome />} />
              </Route>
              <Route element={<RequireAuth roles={['superadmin']} />}>
                <Route path="superadmin" element={<SuperadminHome />} />
              </Route>
              <Route path="chat" element={<Chat />} />
              <Route path="chat/:id" element={<Chat />} />
              <Route path="configuracion" element={<SettingsLayout />}>
                <Route index element={<SettingsIndex />} />
                <Route path="cuenta" element={<Cuenta />} />
                <Route path="seguridad" element={<Seguridad />} />
                <Route path="apariencia" element={<Apariencia />} />
                <Route path="accesibilidad" element={<Accesibilidad />} />
                <Route path="idioma" element={<Idioma />} />
                <Route path="notificaciones" element={<Notificaciones />} />
                <Route path="privacidad" element={<Privacidad />} />
                <Route path="datos" element={<Datos />} />
                <Route path="*" element={<Navigate to="/configuracion" replace />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
