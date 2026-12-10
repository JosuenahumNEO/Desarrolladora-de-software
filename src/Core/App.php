<?php

namespace App\Core;

class App
{
    protected $controller = 'HomeController';
    protected $method = 'index';
    protected $params = [];

    public function __construct()
    {
        $url = $this->parseUrl();

        $controllersDir = dirname(__DIR__) . '/Controllers/';
        if (isset($url[0]) && file_exists($controllersDir . ucfirst($url[0]) . 'Controller.php')) {
            $this->controller = ucfirst($url[0]) . 'Controller';
            unset($url[0]);
        }

        $controllerClass = "\\App\\Controllers\\" . $this->controller;
        $this->controller = new $controllerClass;

        if (isset($url[1])) {
            if ($this->isRoutable($this->controller, $url[1])) {
                $this->method = $url[1];
                unset($url[1]);
            }
        } else {
            // Determine the default method for the resolved controller
            if (method_exists($this->controller, 'index')) {
                $this->method = 'index';
            } elseif (method_exists($this->controller, 'home')) {
                $this->method = 'home';
            } elseif (method_exists($this->controller, 'login')) {
                $this->method = 'login';
            }
        }

        $this->params = $url ? array_values($url) : [];

        call_user_func_array([$this->controller, $this->method], $this->params);
    }

    /**
     * Solo se pueden invocar por URL los métodos públicos declarados en el
     * propio controlador (no los heredados de Core\Controller como view() o
     * model(), ni métodos mágicos o estáticos).
     */
    private function isRoutable(object $controller, string $method): bool
    {
        if (!method_exists($controller, $method) || str_starts_with($method, '__')) {
            return false;
        }

        $ref = new \ReflectionMethod($controller, $method);

        return $ref->isPublic()
            && !$ref->isStatic()
            && $ref->getDeclaringClass()->getName() === get_class($controller);
    }

    public function parseUrl()
    {
        $url = $_GET['url'] ?? null;

        // Sin ?url= (p. ej. /api/login bajo `php -S`), se usa la ruta de la petición.
        if ($url === null) {
            $path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
            $path = trim($path, '/');
            if ($path !== '' && $path !== 'index.php') {
                $url = $path;
            }
        }

        if ($url !== null && trim($url, '/') !== '') {
            return explode('/', filter_var(rtrim($url, '/'), FILTER_SANITIZE_URL));
        }
        return ['home'];
    }
}
