// PreCut, the video editor from FutureLabs Studio. Shown on /precut and as a card on /studio.
//
// The APK is a GitHub Release on SavieJay/PreCut (public). The "latest" link always serves the
// release marked latest there, so a new version needs no change here except `version` and `size`.

export const PRECUT = {
  version: '1.1.0',
  size: '36.0 MB',
  minAndroid: '8.0',
  apk: 'https://github.com/SavieJay/PreCut/releases/latest/download/PreCut.apk',
  releases: 'https://github.com/SavieJay/PreCut/releases',
} as const;

export const PRECUT_STEPS = [
  {
    title: 'Start a project',
    text: 'Open PreCut and add clips, photos and music from your phone. Drafts save as you go.',
  },
  {
    title: 'Edit on the timeline',
    text: 'Trim, split and reorder with snapping, add text, filters and transitions — or let AI Edit and AutoCut make the first pass.',
  },
  {
    title: 'Export',
    text: '480p to 4K, H.264 or HEVC, with no watermark. Save a GIF, just the audio, or a single frame too.',
  },
];

export const PRECUT_FEATURES = [
  {
    tag: 'Timeline',
    title: 'Edit on a timeline',
    text: 'Trim, split, reorder and replace, with snapping to edges, beats and the playhead. Speed from 0.1x to 100x with smooth curves, reverse and freeze frames. Every change can be undone.',
  },
  {
    tag: 'AI Edit',
    title: 'Describe the edit',
    text: 'Tell AI Edit what you want, like a 30-second upbeat cut with a title, and see each change before it is kept. It reads a written summary of your project, never the video. 10 requests a month are free.',
  },
  {
    tag: 'AutoCut',
    title: 'Cuts to the beat',
    text: 'Pick your clips and a song and AutoCut lands each cut on the beat. Or start from one of 12 templates, drop in your clips and change the words.',
  },
  {
    tag: 'Captions',
    title: 'Captions from your voice',
    text: 'Auto captions in eight languages, with the spoken word lit up, editable by word and saved as .srt. Only the sound is sent, after you agree, and music is left out. 30 minutes a month are free.',
  },
  {
    tag: 'Effects',
    title: 'Filters, effects and text',
    text: '62 filters plus your own .cube LUTs, 46 effects, 30 transitions, and styled text in 24 fonts with glow, curves and animation. Keyframes with easing animate it all.',
  },
  {
    tag: 'Export',
    title: '4K, no watermark',
    text: '480p to 4K at 24 to 60fps, H.264 or HEVC, and HDR where your phone supports it. Exports keep running in the background. Save a GIF, the audio, or a single frame.',
  },
];

export const PRECUT_INSTALL = [
  'Tap Download the APK. If your browser asks whether to keep the file, choose to download it.',
  'Open the file: tap Open in the download notification, or find PreCut.apk in your Downloads.',
  'Allow the install: if Android asks, turn on Allow from this source, then go back.',
  'Tap Install, then Open. Play Protect may check the app first — that is normal for apps from outside Google Play.',
];

export const PRECUT_WORKS_WITH = ['Up to 4K 60fps', 'H.264 & HEVC', 'HDR export', 'GIF & audio-only', '.srt captions', '.cube LUTs'];
