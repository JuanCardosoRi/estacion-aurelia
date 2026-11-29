# Error 004 — Despliegue no se publica

1. Comprueba que el proyecto Pages esté conectado al repositorio de GitHub y que `main` sea la rama de producción.
2. Usa el directorio raíz del repositorio, deja vacío el comando de compilación y configura `.` como directorio de salida.
3. Confirma que `functions/api/interrogar.js` está en la carpeta `functions/` de la raíz.
4. Revisa el estado y los logs del despliegue. Si la cuota gratuita de Workers se agotó, espera a que se restablezca o revisa los límites vigentes antes de cambiar de plan.
5. Configura `GEMINI_API_KEY` como secret para Production y vuelve a publicar. Nunca la guardes en el repositorio ni en el navegador.
