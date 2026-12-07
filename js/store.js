// Capa de datos del sitio de la Catedral.
// - Sin configuración de Firebase: modo DEMO (todo se guarda en el navegador).
// - Con configuración: modo FIREBASE (Firestore + Authentication, plan gratuito Spark).
import { firebaseConfig } from '../firebase-config.js';

const VERSION_SDK = '13.4.0';
const BASE = `https://www.gstatic.com/firebasejs/${VERSION_SDK}/`;
export const SECCIONES = ['cal', 'intCfg', 'destacada', 'especiales', 'metas', 'datos', 'liturgico'];
export const SECCIONES_OFICINA = ['cal', 'intCfg', 'destacada', 'especiales', 'metas'];
export const codigoDe = n => 'INT-' + String(n).padStart(2, '0');

const CAMPOS_INTENCION = ['creada', 'tipo', 'por', 'fecha', 'hora', 'solicita', 'contacto', 'metodo', 'monto', 'origen', 'comprobante', 'estado'];
const limpiar = it => Object.fromEntries(CAMPOS_INTENCION.map(k => [k, it[k] ?? (k === 'comprobante' ? false : '')]));

/* ---------------- DEMO ---------------- */
function storeDemo() {
  const CLAVE = 'catedral_demo_v3_3';
  return {
    modo: 'demo',
    async cargarTodo() { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch (_) { return null; } },
    guardarTodo(S) { localStorage.setItem(CLAVE, JSON.stringify(S)); },
    reiniciar() { try { localStorage.removeItem(CLAVE); } catch (_) {} },
  };
}

/* ---------------- FIREBASE ---------------- */
async function storeFirebase() {
  const [{ initializeApp }, fs, au] = await Promise.all([
    import(BASE + 'firebase-app.js'),
    import(BASE + 'firebase-firestore.js'),
    import(BASE + 'firebase-auth.js'),
  ]);
  const app = initializeApp(firebaseConfig);
  const db = fs.getFirestore(app);
  const auth = au.getAuth(app);
  const contador = fs.doc(db, 'contadores', 'intenciones');
  let quitarEscucha = null;

  return {
    modo: 'firebase',

    // Contenido público (calendario, avisos, horarios…). Cada sección se guarda como JSON en contenido/{seccion}.
    async cargarContenido() {
      const snap = await fs.getDocs(fs.collection(db, 'contenido'));
      const out = {};
      snap.forEach(d => { try { out[d.id] = JSON.parse(d.data().json); } catch (_) {} });
      return out;
    },
    async guardarSeccion(seccion, valor) {
      await fs.setDoc(fs.doc(db, 'contenido', seccion), {
        json: JSON.stringify(valor),
        actualizado: fs.serverTimestamp(),
        por: auth.currentUser ? auth.currentUser.email : '',
      });
    },

    // Intenciones: el código INT-01, INT-02… sale de un contador con transacción.
    async crearIntencion(it) {
      const ref = fs.doc(fs.collection(db, 'intenciones'));
      const numero = await fs.runTransaction(db, async tx => {
        const c = await tx.get(contador);
        if (!c.exists()) throw new Error('Falta crear contadores/intenciones (ver README)');
        const n = c.data().n + 1;
        tx.update(contador, { n });
        tx.set(ref, { ...limpiar(it), numero: n, codigo: codigoDe(n), registradaPor: auth.currentUser ? auth.currentUser.email : '', ts: fs.serverTimestamp() });
        return n;
      });
      return { id: ref.id, numero, codigo: codigoDe(numero) };
    },
    async actualizarIntencion(id, cambios) {
      await fs.updateDoc(fs.doc(db, 'intenciones', id), cambios);
    },
    escucharIntenciones(desde, cb) {
      if (quitarEscucha) quitarEscucha();
      const q = fs.query(fs.collection(db, 'intenciones'), fs.where('fecha', '>=', desde));
      quitarEscucha = fs.onSnapshot(q, snap => cb(snap.docs.map(d => ({ id: d.id, ...d.data(), ts: undefined }))),
        e => console.error('Intenciones:', e));
    },

    // Usuarios: correo y contraseña; el rol está en usuarios/{uid}.rol ('oficina' o 'soporte').
    async rolDe(user) {
      const d = await fs.getDoc(fs.doc(db, 'usuarios', user.uid));
      return d.exists() ? d.data().rol : null;
    },
    async entrar(correo, clave) {
      const r = await au.signInWithEmailAndPassword(auth, correo, clave);
      const rol = await this.rolDe(r.user);
      if (!rol) { await au.signOut(auth); throw new Error('sin-rol'); }
      return { rol, correo: r.user.email };
    },
    async salir() { if (quitarEscucha) { quitarEscucha(); quitarEscucha = null; } await au.signOut(auth); },
    alCambiarSesion(cb) {
      au.onAuthStateChanged(auth, async user => {
        if (!user) return cb(null);
        try { const rol = await this.rolDe(user); cb(rol ? { rol, correo: user.email } : null); } catch (_) { cb(null); }
      });
    },
    async recuperarClave(correo) { await au.sendPasswordResetEmail(auth, correo); },
  };
}

export async function crearStore() {
  if (firebaseConfig && firebaseConfig.apiKey) {
    try { return await storeFirebase(); }
    catch (e) { console.error('No se pudo iniciar Firebase, se usa el modo demo:', e); }
  }
  return storeDemo();
}
