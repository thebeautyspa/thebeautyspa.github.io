# ESTADO_SISTEMA · The Beauty Spa (POS/agenda PWA + reservas) · 04/12/2026
1. EN LÍNEA: POS/agenda https://thebeautyspa.github.io (iPad) y reservas públicas https://thebeautyspa.github.io/reservas/ (clon exacto de HubSpot, sin letrero, noindex).
2. HubSpot: las 3 páginas viejas (/reservas-spa, /recepcion, /reservas) despublicadas; dan 404. GitHub sin tokens activos.
3. Datos: Supabase euhgwhtrwvdocribbcvz, tenant 1; el POS y el link comparten spa_reservas, spa_servicios y spa_recursos (tiempo real).
4. PROBADO REAL (03/12): 3 reservas hechas desde el celular llegaron a la agenda del iPad. Ya canceladas por Miguel.
5. NUEVO 04/12: Domicilio = +$35 en masajes y faciales (no paquetes/productos). Regla por categoría "Masajes"/"Faciales".
6. Domicilio en POS: botón "Domicilio +$35" en Venta; sube el precio de las fichas y el carrito marca " · Domicilio".
7. Domicilio en Agenda: casilla en la cita; se guarda como [DOMICILIO] al inicio de las notas (sin cambiar la base); marca el bloque, suma al ingreso esperado y al cobrar.
8. Domicilio en el link público: casilla (ES/EN) solo en masajes y faciales; total +$35; envía [DOMICILIO] en p_notas.
9. Pruebas: /home/claude/spa_test/e2e.js → 65 ok, 0 fallas; link público probado con Playwright (masaje $105→$140, paquetes sin casilla).
10. SIN VERIFICAR: Domicilio en el iPad y celular reales; "Bloquear horario" no bloquea el link público; tiempo de traslado/limpieza para Domicilio no se cambió.
11. Publicar: copiar a C:\Users\Home\Documents\TheBeautySpa y ejecutar Publicar_TheBeautySpa.bat (Win+R con la ruta).
12. SIGUE: Miguel cambia la contraseña escrita en el chat; probar Domicilio real en el iPad.
