# 00-prueba

Proyecto de ejemplo para aprender a usar **git** paso a paso, junto con Claude Code.

## Objetivo

Practicar el flujo básico de git en una carpeta pequeña: crear un repositorio, hacer cambios, revisarlos y guardarlos en commits.

## Comandos básicos

| Comando | Para qué sirve |
|---|---|
| `git init` | Crea un repositorio nuevo en la carpeta actual |
| `git status` | Muestra qué archivos cambiaron y cuáles están listos para guardar |
| `git add <archivo>` | Prepara un archivo para el siguiente commit (`git add .` prepara todos) |
| `git commit -m "mensaje"` | Guarda los cambios preparados con un mensaje descriptivo |
| `git log --oneline` | Muestra el historial de commits de forma resumida |
| `git diff` | Muestra los cambios que aún no se han preparado |

## Flujo de trabajo

1. Hacer cambios en los archivos.
2. Revisar con `git status` y `git diff`.
3. Preparar con `git add`.
4. Guardar con `git commit -m "descripción del cambio"`.
5. Repetir.

## Ejemplo

```bash
git init
git status
git add README.md
git commit -m "Agregar README"
git log --oneline
```

## Buenas prácticas

- Haz commits pequeños y frecuentes.
- Escribe mensajes que expliquen qué cambió y por qué.
- Revisa `git status` antes de cada commit.
- No subas archivos con contraseñas o datos privados.

## Estado del proyecto

Repositorio recién inicializado. Próximo paso: construir una app sencilla y registrar cada avance con un commit.
