import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PersonalizationProvider } from '../context/PersonalizationContext';
import { AppRoutes } from '../App';
import { soundEngine } from '../utils/soundEngine';

function renderAtPersonalize() {
  return render(
    <MotionConfig reducedMotion="always">
      <PersonalizationProvider>
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      </PersonalizationProvider>
    </MotionConfig>
  );
}

function enterExperience({ disableSound = false, disableMusic = false } = {}) {
  const fileInput = document.querySelector('input[type="file"]');
  const photo = new File(['img'], 'kiran.jpg', { type: 'image/jpeg' });
  fireEvent.change(fileInput, { target: { files: [photo] } });

  const nameInput = screen.getByPlaceholderText('Enter their name or nickname...');
  fireEvent.change(nameInput, { target: { value: 'Kiran' } });

  if (disableSound) {
    fireEvent.click(screen.getByRole('switch', { name: /Sound effects/i }));
  }
  if (disableMusic) {
    fireEvent.click(screen.getByRole('switch', { name: /Background music/i }));
  }

  fireEvent.click(
    screen.getByRole('button', { name: /Create Their Little Moment/i })
  );
  fireEvent.click(
    screen.getByRole('button', { name: /Click here to reveal/i })
  );
}

describe('Phase 2 & 3 — Audio & Sound Preference Controls', () => {
  it('plays bundled music, persists playback state across stages, and triggers enabled sound effects', async () => {
    const playMock = vi
      .spyOn(window.HTMLMediaElement.prototype, 'play')
      .mockImplementation(() => Promise.resolve());
    const pauseMock = vi
      .spyOn(window.HTMLMediaElement.prototype, 'pause')
      .mockImplementation(() => {});
    const soundSpy = vi.spyOn(soundEngine, 'play');

    renderAtPersonalize();
    enterExperience({ disableSound: false, disableMusic: false });

    const musicBtn = screen.getByRole('button', {
      name: /Play background music/i,
    });
    expect(screen.getByText('Play music')).toBeInTheDocument();

    fireEvent.click(musicBtn);
    expect(playMock).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('Pause music')).toBeInTheDocument();

    // Advance to Stage 2: music remains playing and does not restart
    fireEvent.click(screen.getByRole('button', { name: /Yes, let’s go!/i }));
    const firstBalloon = await screen.findByRole('button', {
      name: /Pop First balloon/i,
    });
    expect(screen.getByText('Pause music')).toBeInTheDocument();
    expect(playMock).toHaveBeenCalledTimes(1);

    fireEvent.click(firstBalloon);
    expect(soundSpy).toHaveBeenCalledWith(
      'balloonPop',
      expect.objectContaining({ enabled: true, muted: false })
    );
    expect(playMock).toHaveBeenCalledTimes(2);

    // Pause music cleanly
    fireEvent.click(
      screen.getByRole('button', { name: /Pause background music/i })
    );
    expect(pauseMock).toHaveBeenCalled();

    // Advance to Stage 5 and open the gift box -> triggers the pop sound too
    fireEvent.click(screen.getByRole('button', { name: /Skip challenge for accessibility/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^Continue$/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Open Letter/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^Continue$/i }));

    const openGiftBtn = await screen.findByRole('button', { name: /Tap to open your gift/i });
    fireEvent.click(openGiftBtn);
    expect(soundSpy).toHaveBeenCalledWith(
      'giftOpen',
      expect.objectContaining({ enabled: true, muted: false })
    );
    expect(playMock).toHaveBeenCalledTimes(3);
  });

  it('respects disabled music & sound effects preferences', async () => {
    const soundSpy = vi.spyOn(soundEngine, 'play');
    renderAtPersonalize();
    enterExperience({ disableSound: true, disableMusic: true });

    expect(screen.getByText(/Music off by creator/i)).toBeInTheDocument();
    expect(screen.getByText(/SFX off/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Yes, let’s go!/i }));
    await screen.findByRole('heading', {
      name: /A Little Challenge Before the Surprise/i,
    });

    fireEvent.click(
      screen.getByRole('button', { name: /Pop First balloon/i })
    );
    expect(soundSpy).toHaveBeenCalledWith(
      'balloonPop',
      expect.objectContaining({ enabled: false })
    );
  });
});
