import dotenv from 'dotenv';
dotenv.config();

export const config = {
  OLLAMA_API: process.env.OLLAMA_API || 'http://swarm04.home:11434/api',
  MODEL: 'mistral:7b',
  NAME: 'Orya',
  LANGUAGE: 'da-DK',
  TEMP_DIR: './data/cache',
  LOG_DIR: './data/logs',
  //PIPER_MODEL_PATH: './data/voices/da_DK-talesyntese-medium.onnx',
  PIPER_MODEL_PATH: '/home/marvin/developer/orya/data/voices/da_DK-talesyntese-medium.onnx',
};
