// Liens vidéo collés dans le Studio → lecteurs intégrables officiels uniquement.
import { describe, expect, it } from 'vitest';
import { videoFromLink, hostOf } from '../src/lib/videoLink.js';

describe('videoFromLink', () => {
  it('YouTube (watch, youtu.be, shorts) → youtube-nocookie', () => {
    expect(videoFromLink('https://www.youtube.com/watch?v=dQw4w9WgXcQ').embed).toBe('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
    expect(videoFromLink('https://youtu.be/dQw4w9WgXcQ').host).toBe('YouTube');
    expect(videoFromLink('https://youtube.com/shorts/dQw4w9WgXcQ').vertical).toBe(true);
  });
  it('Vimeo et Dailymotion', () => {
    expect(videoFromLink('https://vimeo.com/123456').embed).toMatch(/^https:\/\/player\.vimeo\.com\/video\/123456\?/);
    expect(videoFromLink('https://dai.ly/x8abc').embed).toBe('https://www.dailymotion.com/embed/video/x8abc');
  });
  it('Facebook : adresse encodée dans le lecteur', () => {
    const v = videoFromLink('https://www.facebook.com/page/videos/1/#x');
    expect(v.embed).toContain(encodeURIComponent('https://www.facebook.com/page/videos/1/'));
  });
  it('refuse le reste', () => {
    expect(videoFromLink('javascript:alert(1)')).toBeNull();
    expect(videoFromLink('https://exemple.com/video.mp4')).toBeNull();
    expect(videoFromLink(null)).toBeNull();
  });
  it('hostOf', () => {
    expect(hostOf('https://player.vimeo.com/video/1')).toBe('Vimeo');
    expect(hostOf('https://autre')).toBe('vidéo');
  });
});
