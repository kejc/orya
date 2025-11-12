import readline from 'readline';
import { askOllama } from './ai/llm.js';
import { speak } from './ai/tts.js';
import { listenAndTranscribe } from './ai/stt.js';
import { config } from './core/config.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(`🤖 ${config.NAME} is online. Type something to begin.`);

async function chatLoop() {
  rl.question('You: ', async (input) => {
    if(input.toLowerCase() === 'exit') {
      rl.close();
      process.exit(0);
    }

    if(input.toLowerCase() === 'speak') {
      const voiceInput = await listenAndTranscribe();
      input = voiceInput;
    }

    try {
      const reply = await askOllama(input);
      console.log(`${config.NAME}: ${reply}\n`);
      await speak(reply);
      chatLoop();
    } catch(err) {
      console.error('ERROR:', err.message);
    }
  });
};

chatLoop();

