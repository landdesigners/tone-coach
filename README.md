# Sìshēng Tone Coach (四声)

A browser app for practising Mandarin tone pronunciation. Record yourself, see your pitch contour drawn against the target tone shape, and get a score and a specific tip. Includes single-syllable drills, two-syllable words with tone sandhi, ear training, and progress tracking.

Pitch scoring runs entirely in the browser, and progress is saved in local storage. The optional word check (on by default, switch it off in Setup) uses the browser's built-in speech recognition, which sends the recording to Google in Chrome or Apple in Safari.

Open `index.html` over HTTPS or `http://localhost` (microphone access needs a secure origin).

## Audio credits

Model pronunciations are native-speaker recordings from [audio-cmn](https://github.com/hugolpz/audio-cmn) by Hugo Lopez. Syllables are spoken by Chen Wang (CC BY-SA) and words by Yue Tan ([CC BY-SA 3.0 US](https://creativecommons.org/licenses/by-sa/3.0/us/)). Files were renamed; the audio is unchanged. The recordings in `audio/` keep their CC BY-SA licence; see [audio/CREDITS.md](audio/CREDITS.md). Items without a recording use the device's text-to-speech voice.
