import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { config } from '../core/config.js';

export async function listenAndTranscribe(duration = 5) {
  const cacheDir = path.resolve(config.TEMP_DIR);
  const audioFile = path.join(cacheDir, 'orya_listen.wav');
  const whisperPath = '/usr/local/bin/whisper'; // justér til din whisper.cpp binary

  console.log(`🎙️  Optager i ${duration} sekunder...`);

  // start optagelse
  const rec = spawn('rec', ['-q', '-r', '16000', '-b', '16', '-c', '1', audioFile]);

  // stop automatisk efter varighed
  await new Promise(resolve => setTimeout(resolve, duration * 1000));
  process.kill(rec.pid, 'SIGINT');

  console.log('🧠  Transskriberer lyd...');

  return new Promise((resolve, reject) => {
    const whisper = spawn(whisperPath, [audioFile, '--language', 'da', '--model', 'base']);
    let output = '';

    whisper.stdout.on('data', d => output += d.toString());
    whisper.stderr.on('data', d => console.error('Whisper:', d.toString()));

    whisper.on('exit', (code) => {
      if (code !== 0) return reject(new Error(`Whisper exited with code ${code}`));

      const lines = output.split('\n').filter(l => l.trim());
      const transcript = lines.pop() || '';
      console.log('📜  Transskription:', transcript);
      resolve(transcript);
    });
  });
}

