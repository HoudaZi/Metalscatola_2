<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CorsMiddleware
{
//  public function handle(Request $request, Closure $next): Response
//     {
//         if ($request->isMethod('OPTIONS')) {
//             return response()->noContent(200)
//                 ->withHeaders($this->headers());
//         }

//         $response = $next($request);

//         return $response->withHeaders($this->headers());
//     }
//     private function headers()
//     {
//         return [
//             'Access-Control-Allow-Origin' => 'http://localhost:5173',
//             'Access-Control-Allow-Methods' => 'GET, POST, PUT, DELETE, OPTIONS',
//             'Access-Control-Allow-Headers' => 'Content-Type, Authorization',
//             ''
//         ];
//     }
}
