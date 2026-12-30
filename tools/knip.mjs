/* knip.mjs — corre knip con el parser en modo compatible.
 *
 * POR QUÉ EXISTE
 *   knip 6 parsea con oxc, que por defecto reserva un ArrayBuffer de varios GiB
 *   ("raw transfer") para pasar el AST entre el binding nativo y JS. En
 *   contenedores o CI con memoria limitada eso aborta con
 *   `RangeError: Array buffer allocation failed` antes de analizar nada.
 *   knip lo permite desactivar con la variable KNIP_DISABLE_RAW_TRANSFER=1,
 *   pero knip importa su parser ANTES de leer knip.config.js, así que ponerla
 *   en el config llega tarde.
 *
 *   Este envoltorio la fija y lanza el binario real, así `npm run knip`
 *   funciona igual en Linux, macOS y Windows (sin `VAR=1 cmd`, que en cmd.exe
 *   no existe).
 *
 * USO
 *   npm run knip
 *   npm run knip -- --fix        # quita exports sin usar (revisar el diff)
 *   npm run knip -- --include files
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../node_modules/knip/bin/knip.js', import.meta.url));
const result = spawnSync(process.execPath, [bin, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, KNIP_DISABLE_RAW_TRANSFER: '1' },
});

/* 2 = knip encontró cosas; se propaga tal cual para que CI falle. */
process.exit(result.status ?? 1);
