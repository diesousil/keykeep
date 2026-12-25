<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Pagination\LengthAwarePaginator;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Cookie;
use App\Http\Responses\Resources\Resource;
use App\Models\Model;
use InvalidArgumentException;

abstract class Controller
{
    private bool $ignoreResource = false;
    
    protected function setIgnoreResource(bool $ignoreResource) {
        $this->ignoreResource = $ignoreResource; 
    }
    protected function getResourceClass(): ?string
    {
        return null;
    }

    private function validateResourceClass(?string $resourceClass)
    {
        if ($resourceClass != null && !is_subclass_of($resourceClass, JsonResource::class)) {
            throw new InvalidArgumentException(
                "A classe {$this->resource} deve estender JsonResource."
            );
        }
    }

    private function applyResource(mixed $data)
    {
        $resourceClass = $this->getResourceClass();

        if (!$resourceClass || is_bool($data) || $this->ignoreResource) {
            return response()->json([
                'success' => true,
                'data'    => $data,
            ], Response::HTTP_OK);
        }

        $this->validateResourceClass($resourceClass);

        if ($data instanceof Model) {
            return new $resourceClass($data);
        } else {
            return $resourceClass::collection($data)->additional(['success' => true]);
        }

    }

    public function success(
        mixed $data
    ): JsonResponse|JsonResource {

        if ($data == null) {
            throw new NotFoundHttpException('Record not found.');
        }

        return $this->applyResource($data);
    }

    public function error(string $message, int $statusCode = Response::HTTP_BAD_REQUEST): JsonResponse
    {
        return response()->json([
            'success' => false,
            'error'   => $message,
        ], $statusCode);
    }

    public function setCookie(string $key, string $value, int $expirationInMinutes)
    {
        return Cookie::make(
            $key,                      // nome do cookie
            $value,                    // valor (o JWT)
            $expirationInMinutes,      // expiração em minutos
            '/',                       // path
            null,                      // domain (null = atual)
            true,                      // secure (true em produção com HTTPS)
            true,                      // httpOnly (IMPORTANTE: impede acesso via JS)
            false,                     // raw
            'none'                     // sameSite: 'lax' | 'strict' | 'none'
        );
    }
}
