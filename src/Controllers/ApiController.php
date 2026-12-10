<?php

namespace App\Controllers;

use App\Core\Controller;

/**
 * API JSON para el frontend en React (frontend/).
 *
 * Rutas (vía /api/<metodo> o ?url=api/<metodo>):
 *   GET  /api/me        → usuario en sesión
 *   POST /api/login     → { correo, contrasena }
 *   POST /api/registro  → { nombre, correo, contrasena, confirmar, terminos }
 *   POST /api/logout
 *
 * Respuestas: { ok: true, data } | { ok: false, error, fields? }
 */
class ApiController extends Controller
{
    public function me(): void
    {
        $this->requireMethod('GET');

        if (empty($_SESSION['usuario_id'])) {
            $this->json(['ok' => false, 'error' => 'No has iniciado sesión.'], 401);
        }

        $this->json(['ok' => true, 'data' => $this->usuarioSesion()]);
    }

    public function login(): void
    {
        $this->requireMethod('POST');
        $body = $this->body();

        $correo   = trim((string) ($body['correo'] ?? ''));
        $password = (string) ($body['contrasena'] ?? '');

        if ($correo === '' || $password === '') {
            $this->json(['ok' => false, 'error' => 'Por favor completa todos los campos.'], 422);
        }

        /** @var \App\Models\User $userModel */
        $userModel = $this->model('User');
        $usuario   = $userModel->findByEmail($correo);

        if (!$usuario || !password_verify($password, $usuario['password'])) {
            $this->json(['ok' => false, 'error' => 'Correo o contraseña incorrectos.'], 401);
        }

        if ($usuario['estado'] !== 'activo') {
            $this->json(['ok' => false, 'error' => 'Tu cuenta está inactiva. Contacta al administrador.'], 403);
        }

        $this->iniciarSesion((int) $usuario['id_usuario'], $usuario['nombre'], $usuario['correo'], $usuario['rol']);
        $this->json(['ok' => true, 'data' => $this->usuarioSesion()]);
    }

    public function registro(): void
    {
        $this->requireMethod('POST');
        $body = $this->body();

        $nombre    = trim((string) ($body['nombre'] ?? ''));
        $correo    = trim((string) ($body['correo'] ?? ''));
        $password  = (string) ($body['contrasena'] ?? '');
        $confirmar = (string) ($body['confirmar'] ?? '');
        $terminos  = !empty($body['terminos']);

        $errores = [];
        if ($nombre === '' || mb_strlen($nombre) > 100) {
            $errores['nombre'] = 'Escribe tu nombre o el de tu empresa (máximo 100 caracteres).';
        }
        if (!filter_var($correo, FILTER_VALIDATE_EMAIL) || mb_strlen($correo) > 150) {
            $errores['correo'] = 'Ingresa un correo electrónico válido.';
        }
        if (strlen($password) < 8 || !preg_match('/[A-ZÁÉÍÓÚÑ]/u', $password)
            || !preg_match('/[a-záéíóúñ]/u', $password) || !preg_match('/\d/', $password)) {
            $errores['contrasena'] = 'La contraseña necesita 8 caracteres, una mayúscula, una minúscula y un número.';
        }
        if ($password !== $confirmar) {
            $errores['confirmar'] = 'Las contraseñas no coinciden.';
        }
        if (!$terminos) {
            $errores['terminos'] = 'Debes aceptar los términos y condiciones para continuar.';
        }

        if ($errores) {
            $this->json(['ok' => false, 'error' => 'Revisa los campos marcados.', 'fields' => $errores], 422);
        }

        /** @var \App\Models\User $userModel */
        $userModel = $this->model('User');

        if ($userModel->findByEmail($correo)) {
            $this->json([
                'ok'     => false,
                'error'  => 'El correo electrónico ya se encuentra registrado.',
                'fields' => ['correo' => 'Este correo ya tiene una cuenta. Inicia sesión.'],
            ], 409);
        }

        // id_rol = 3 → 'usuario' (cliente), según database/init.sql
        $nuevoId = $userModel->create([
            'id_rol'   => 3,
            'nombre'   => $nombre,
            'correo'   => $correo,
            'password' => password_hash($password, PASSWORD_DEFAULT),
            'estado'   => 'activo',
        ]);

        if (!$nuevoId) {
            $this->json(['ok' => false, 'error' => 'Ocurrió un error al registrar la cuenta. Intenta de nuevo más tarde.'], 500);
        }

        $this->iniciarSesion($nuevoId, $nombre, $correo, 'usuario');
        $this->json(['ok' => true, 'data' => $this->usuarioSesion()], 201);
    }

    public function logout(): void
    {
        $this->requireMethod('POST');

        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
        }
        session_destroy();

        $this->json(['ok' => true, 'data' => null]);
    }

    // -------------------------------------------------------------------------

    private function iniciarSesion(int $id, string $nombre, string $correo, string $rol): void
    {
        // Evita la fijación de sesión.
        session_regenerate_id(true);

        $_SESSION['usuario_id']     = $id;
        $_SESSION['usuario_nombre'] = $nombre;
        $_SESSION['usuario_correo'] = $correo;
        $_SESSION['usuario_rol']    = $rol;
    }

    private function usuarioSesion(): array
    {
        return [
            'id'     => (int) $_SESSION['usuario_id'],
            'nombre' => $_SESSION['usuario_nombre'] ?? '',
            'correo' => $_SESSION['usuario_correo'] ?? '',
            'rol'    => $_SESSION['usuario_rol'] ?? 'usuario',
        ];
    }

    private function body(): array
    {
        $tipo = $_SERVER['CONTENT_TYPE'] ?? '';
        if (!str_contains($tipo, 'application/json')) {
            // Exigir JSON impide que un formulario de otro sitio dispare estas acciones (CSRF simple).
            $this->json(['ok' => false, 'error' => 'Se esperaba un cuerpo JSON.'], 415);
        }

        $datos = json_decode(file_get_contents('php://input') ?: '', true);
        return is_array($datos) ? $datos : [];
    }

    private function requireMethod(string $metodo): void
    {
        if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== $metodo) {
            header('Allow: ' . $metodo);
            $this->json(['ok' => false, 'error' => 'Método no permitido.'], 405);
        }
    }

    private function json(array $payload, int $status = 200): never
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE);
        exit;
    }
}
