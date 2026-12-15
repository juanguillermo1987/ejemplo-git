# 20 ejercicios de git

Practica en la terminal de Cursor (`` Ctrl + ` ``). Cada ejercicio indica qué hacer y qué comando probar. Marca cada uno al terminarlo.

> Consejo: ejecuta `git status` después de cada ejercicio para ver qué cambió.

## Nivel 1: Básico

- [ ] **1. Ver el estado.** Ejecuta `git status` y lee qué dice.
- [ ] **2. Ver el historial.** Ejecuta `git log` y luego `git log --oneline`. ¿Qué diferencia ves?
- [ ] **3. Crear un archivo.** Crea `notas.txt` con cualquier texto. Ejecuta `git status`: debe aparecer como *untracked*.
- [ ] **4. Preparar el archivo.** Ejecuta `git add notas.txt` y luego `git status`. ¿Cambió el color o la sección?
- [ ] **5. Hacer un commit.** Ejecuta `git commit -m "Agregar notas.txt"` y revisa con `git log --oneline`.

## Nivel 2: Revisar cambios

- [ ] **6. Modificar un archivo.** Agrega una línea a `notas.txt` y ejecuta `git diff`. Observa las líneas con `+`.
- [ ] **7. Diff de lo preparado.** Ejecuta `git add notas.txt` y luego `git diff --staged`.
- [ ] **8. Commit con otro mensaje.** Haz commit con un mensaje que explique el cambio.
- [ ] **9. Ver un commit concreto.** Ejecuta `git show` para ver el último commit con sus cambios.
- [ ] **10. Ignorar archivos.** Crea `.gitignore` con la línea `*.log`, crea `prueba.log` y comprueba con `git status` que no aparece.

## Nivel 3: Deshacer cambios

- [ ] **11. Descartar un cambio.** Modifica `notas.txt` sin preparar y ejecuta `git restore notas.txt`. El cambio desaparece.
- [ ] **12. Quitar de preparación.** Modifica el archivo, haz `git add notas.txt` y luego `git restore --staged notas.txt`.
- [ ] **13. Corregir el último commit.** Cambia el mensaje con `git commit --amend -m "Nuevo mensaje"` (solo si no lo has subido a ningún remoto).
- [ ] **14. Revertir un commit.** Ejecuta `git revert HEAD` para crear un commit que deshace el anterior, sin borrar historial.
- [ ] **15. Ver el historial de un archivo.** Ejecuta `git log --oneline -- notas.txt`.

## Nivel 4: Ramas

- [ ] **16. Crear una rama.** Ejecuta `git switch -c experimento` y comprueba con `git branch`.
- [ ] **17. Commit en la rama.** Crea `idea.txt`, haz commit y vuelve con `git switch master`. ¿Sigue existiendo `idea.txt`?
- [ ] **18. Fusionar la rama.** Desde `master`, ejecuta `git merge experimento`. Ahora `idea.txt` debe aparecer.
- [ ] **19. Borrar la rama.** Ejecuta `git branch -d experimento` una vez fusionada.
- [ ] **20. Provocar un conflicto.** Crea dos ramas que cambien la misma línea de `notas.txt`, fusiónalas y resuelve el conflicto editando el archivo. Termina con `git add` y `git commit`.

## Reto final

Ejecuta `git log --oneline --graph --all` y mira cómo quedó tu historial de ramas y fusiones.

## Si algo sale mal

- `git status` casi siempre te dice qué hacer a continuación.
- `git reflog` muestra todo lo que has hecho, incluso commits que parecen perdidos.
- Pídele a Claude Code que te explique cualquier mensaje de error que no entiendas.
