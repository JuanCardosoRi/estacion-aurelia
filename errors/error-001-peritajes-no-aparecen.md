# Error 001 — Peritajes no aparecen

1. Comprueba que Cloudflare Pages publicó el commit más reciente de `main`.
2. Envía `POST /api/interrogar` con `{"accion":"estado"}` y revisa que responda JSON con los peritajes.
3. Confirma que `functions/api/interrogar.js` está en la raíz del repositorio y revisa sus logs en **Workers & Pages > proyecto > Functions > Logs**.
4. Recarga el juego después de corregir el despliegue o la función.
