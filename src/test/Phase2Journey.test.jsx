import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PersonalizationProvider } from '../context/PersonalizationContext';
import { AppRoutes } from '../App';

function renderWithRouter(initialEntries = ['/']) {
  return render(
    <MotionConfig reducedMotion="always">
      <PersonalizationProvider>
        <MemoryRouter initialEntries={initialEntries}>
          <AppRoutes />
        </MemoryRouter>
      </PersonalizationProvider>
    </MotionConfig>
  );
}

function completePersonalization(name = 'Aarav', filename = 'aarav.jpg') {
  const fileInput = document.querySelector('input[type="file"]');
  const photo = new File(['photo-bytes'], filename, { type: 'image/jpeg' });
  fireEvent.change(fileInput, { target: { files: [photo] } });

  const nameInput = screen.getByPlaceholderText('Enter their name or nickname...');
  fireEvent.change(nameInput, { target: { value: name } });

  const createBtn = screen.getByRole('button', {
    name: /Create Their Little Moment/i,
  });
  fireEvent.click(createBtn);

  fireEvent.click(
    screen.getByRole('button', { name: /Click here to reveal/i })
  );
  fireEvent.click(
    screen.getByRole('button', { name: /Back to Creator Preview/i })
  );
}

describe('Phase 2 — Creator Journey & Five-Stage Birthday Experience', () => {
  it('handles missing data safely on /preview, /experience, and /m/:experienceId', () => {
    const previewRender = renderWithRouter(['/preview']);
    expect(
      screen.getByRole('heading', { name: /Add their photo and name first/i })
    ).toBeInTheDocument();
    previewRender.unmount();

    const expRender = renderWithRouter(['/experience']);
    expect(
      screen.getByRole('heading', { name: /Personalize their story first/i })
    ).toBeInTheDocument();
    expRender.unmount();

    renderWithRouter(['/m/test-123']);
    expect(
      screen.getByRole('heading', {
        name: /Shared birthday links arrive with backend persistence/i,
      })
    ).toBeInTheDocument();
  });

  it('supports Creator Preview, Back to Edit preserving draft, and honest Experience Confirmation', () => {
    renderWithRouter(['/']);
    completePersonalization('Aarav', 'aarav.jpg');

    expect(
      screen.getByRole('heading', { name: /Your Little Moment Is Taking Shape/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Happy Birthday, Aarav!')).toBeInTheDocument();

    // Back to Edit preserves photo and name
    fireEvent.click(screen.getByRole('button', { name: /Back to Edit/i }));
    expect(screen.getByDisplayValue('Aarav')).toBeInTheDocument();
    expect(screen.getByText('aarav.jpg')).toBeInTheDocument();

    // Return to Creator Preview -> Create Experience -> Confirmation
    fireEvent.click(
      screen.getByRole('button', { name: /Create Their Little Moment/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Click here to reveal/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Back to Creator Preview/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Create Experience/i })
    );

    expect(
      screen.getByRole('heading', { name: /Something special is almost ready!/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Awaiting server persistence \(no link generated yet\)/i)
    ).toBeInTheDocument();
  });

  it('walks through all five stages dynamically and replays cleanly without losing personalization', async () => {
    renderWithRouter(['/']);
    completePersonalization('Sana', 'sana.png');

    fireEvent.click(
      screen.getByRole('button', { name: /Preview Birthday Experience/i })
    );

    // STAGE 1: WELCOME
    expect(
      screen.getByRole('heading', { name: 'Hey, Sana!' })
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Special birthday portrait of Sana/i)
    ).toBeInTheDocument();

    // Playful "Maybe later..." interaction must not block continuation
    fireEvent.click(screen.getByRole('button', { name: /Maybe later/i }));
    expect(
      screen.getByText(/balloons are floating patiently/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Yes, let’s go!/i }));

    // STAGE 2: BALLOON CHALLENGE
    expect(
      await screen.findByRole('heading', {
        name: /A Little Challenge Before the Surprise/i,
      })
    ).toBeInTheDocument();

    for (let i = 1; i <= 4; i += 1) {
      fireEvent.click(
        screen.getByRole('button', { name: new RegExp(`(${i} of 4)`, 'i') })
      );
    }

    expect(
      screen.getByText(/May your days be filled with happiness/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/May your dreams find their way to you/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Keep smiling and shining/i)).toBeInTheDocument();
    expect(
      screen.getByText(/You deserve all the beautiful things in life/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/4 of 4 wishes discovered/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Continue$/i }));

    // STAGE 3: FLOWER SURPRISE
    expect(
      await screen.findByRole('heading', { name: /A Little Bouquet, Just for You/i })
    ).toBeInTheDocument();

    const flowerContinue = await screen.findByRole(
      'button',
      { name: /^Continue$/i },
      { timeout: 2500 }
    );
    expect(
      screen.getByText(/may your life bloom with happiness, love and beautiful memories, Sana/i)
    ).toBeInTheDocument();
    fireEvent.click(flowerContinue);

    // STAGE 4: BIRTHDAY LETTER
    expect(
      await screen.findByRole('heading', { name: /A Little Letter From the Heart/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Open Letter/i }));
    expect(screen.getByText('Dear Sana,')).toBeInTheDocument();
    expect(
      screen.getByText(/endless happiness, beautiful memories/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/Little Memories/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Continue$/i }));

    // STAGE 5: FINAL GIFT
    expect(
      await screen.findByRole('heading', { name: /One Last Little Surprise!/i })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Tap to open your gift/i })
    );

    expect(screen.getByTestId('gift-confetti')).toBeInTheDocument();
    expect(
      screen.queryByAltText(/Birthday keepsake portrait of Sana/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Happy Birthday, Sana!' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Made with love, just for you\./i)
    ).toBeInTheDocument();

    // REPLAY EXPERIENCE
    fireEvent.click(screen.getByRole('button', { name: /Replay Experience/i }));

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Hey, Sana!' })
      ).toBeInTheDocument();
    });

    // Verify Stage 2 balloons reset properly on replay
    fireEvent.click(screen.getByRole('button', { name: /Yes, let’s go!/i }));
    expect(
      await screen.findByText(/0 of 4 wishes discovered/i)
    ).toBeInTheDocument();
  });
});
