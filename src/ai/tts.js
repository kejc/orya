import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from '../core/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function speak(text) {
  const modelPath = path.resolve(config.PIPER_MODEL_PATH);
  const piperPath = '/usr/local/bin/piper/piper';
  const cacheDir = path.resolve(config.TEMP_DIR);
  const finalOut = path.join(cacheDir, 'orya_speak.wav');

  return new Promise((resolve) => {
    // start piper
    const piper = spawn(piperPath, ['--model', modelPath], {
      stdio: ['pipe', 'ignore', 'pipe']
    });

    piper.stderr.on('data', d => console.error('Piper stderr:', d.toString()));
    piper.stdin.write(text);
    piper.stdin.end();

    piper.on('exit', () => {
      const root = process.cwd();
      // find alle midlertidige wav'er
      const wavs = fs.readdirSync(root)
        .filter(f => f.endsWith('.wav') && /^\d+\.wav$/.test(f))
        .map(f => path.join(root, f))
        .sort((a, b) => fs.statSync(a).mtimeMs - fs.statSync(b).mtimeMs);

      if (!wavs.length) {
        console.error('Ingen wav-filer fundet.');
        return resolve();
      }

      // kombiner dem med sox
      const soxArgs = [...wavs, finalOut];
      console.log('🔊 Fletter', wavs.length, 'filer til', finalOut);
      const sox = spawnSync('sox', soxArgs);
      if (sox.error) console.error('Sox error:', sox.error);

      // slet midlertidige filer
      for (const f of wavs) fs.unlinkSync(f);

      // afspil samlet fil og frigiv kontrollen
      const play = spawn('play', [finalOut]);
      play.on('exit', () => resolve());
      play.on('error', () => resolve());
    });
  });
}

