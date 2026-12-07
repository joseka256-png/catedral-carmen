# Catedral Nuestra Señora del Carmen · Cartago

Sitio web de la Catedral Nuestra Señora del Carmen (Diócesis de Cartago). Desarrollo donado por ISCR Tech; soporte: WhatsApp 8690-1930.

- Sitio informativo: horarios, celebración destacada, calendario, grupos y contacto.
- Restauración: metas cumplidas y por cumplir (sin montos) y formas de donar.
- Intenciones de misa: formulario web con código (el comprobante de SINPE se envía por WhatsApp a la oficina) y registro en persona desde la oficina, con boleta y lista del día imprimibles.
- Panel administrativo con dos roles: **Oficina parroquial** (día a día) y **Soporte ISCR Tech** (datos de pago, tiempo litúrgico, respaldos, usuarios).

## Modos de funcionamiento

| Modo | Cuándo | Dónde se guardan los datos | Acceso al panel |
|---|---|---|---|
| Demo | `firebase-config.js` tiene `null` | En el navegador de cada persona | PIN de prueba: oficina 1234 · soporte 2026 |
| Firebase | `firebase-config.js` tiene la configuración del proyecto | Firestore (plan gratuito Spark) | Correo y contraseña de cada usuario |

## Archivos

- `index.html`: página y estilos.
- `js/app.js`: lógica del sitio y del panel.
- `js/store.js`: capa de datos (demo o Firebase).
- `firebase-config.js`: configuración del proyecto de Firebase.
- `firestore.rules`: reglas de seguridad (quién puede leer y escribir qué).

## Conectar Firebase (una sola vez)

Recomendado: crear el proyecto con la cuenta de Google **de la parroquia** y agregar a Soporte como propietario.

1. **Crear el proyecto** en https://console.firebase.google.com (sin Google Analytics). El plan gratuito Spark alcanza: no se usa Storage porque los comprobantes llegan por WhatsApp.
2. **App web**: Configuración del proyecto → Tus apps → `</>` → registrar. Copiar el objeto `firebaseConfig` en `firebase-config.js`.
3. **Firestore**: Compilación → Firestore Database → Crear base de datos (modo producción, ubicación `nam5` o `us-east1`).
4. **Reglas**: Firestore → Reglas → pegar el contenido de `firestore.rules` → Publicar.
5. **Authentication**: Compilación → Authentication → Comenzar → habilitar **Correo electrónico/contraseña**. En Configuración → Dominios autorizados, agregar `joseka256-png.github.io` (y el dominio propio cuando exista).
6. **Usuarios**: Authentication → Usuarios → Agregar usuario (uno para la oficina y uno para Soporte). Copiar el **UID** de cada uno.
7. **Roles y contador**: en Firestore, crear a mano:
   - Colección `usuarios`, documento con ID = UID de la oficina → campo `rol` (texto) = `oficina`.
   - Colección `usuarios`, documento con ID = UID de Soporte → campo `rol` = `soporte`.
   - Colección `contadores`, documento `intenciones` → campo `n` (número) = `0`.
8. **Contenido inicial**: subir los cambios a GitHub, entrar al panel con el usuario de Soporte → Respaldo → **Publicar contenido actual**.
9. Revisar con Soporte: cambiar en «Datos y pagos» el SINPE, IBAN, teléfonos y correo reales.

## Seguridad

- El público solo puede **crear** intenciones (como «nueva» y sin comprobante); nunca puede leerlas.
- La oficina edita calendario, celebración destacada, horarios especiales, metas y configuración de intenciones.
- Solo Soporte cambia datos de pago, tiempo litúrgico y usuarios.
- Los datos de `firebase-config.js` no son secretos; la protección la dan las reglas.
