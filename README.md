https://chatgpt.com/c/6914d3cc-bb34-8328-aa42-c880812bed4b

### Dependencies

- alsa-utils
- build-essential
- ffmpeg
- libsndfile1
- libsndfile1-dev
- sox

#### Piper

```bash
# Download binary (Linux x86_64)
wget https://github.com/rhasspy/piper/releases/latest/download/piper_linux_x86_64.tar.gz
tar -xzf piper_linux_x86_64.tar.gz
sudo mv piper /usr/local/bin/

# Opret mappe til voices
mkdir -p ~/piper_voices
cd ~/piper_voices

# Download dansk stemme
wget https://huggingface.co/rhasspy/piper-voices/resolve/main/da/da_DK/nst_talesyntese/medium/da_DK-nst_talesyntese-medium.onnx
wget https://huggingface.co/rhasspy/piper-voices/resolve/main/da/da_DK/nst_talesyntese/medium/da_DK-nst_talesyntese-medium.onnx.json
```

#### Whisper

```bash
cd ~
git clone https://github.com/ggerganov/whisper.cpp.git
cd whisper.cpp
make

sudo ln -s ~/whisper.cpp/main /usr/local/bin/whisper
```
