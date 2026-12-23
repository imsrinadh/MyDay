import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PersonalizationProvider } from '../context/PersonalizationContext';
import { AppRoutes } from '../App';

function renderApp() {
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

function getFileInputs() {
  return document.querySelectorAll('input[type="file"]');
}

describe('Photo Memories Gallery & Sealed Prewritten Birthday Letter', () => {
  it('omits any custom letter editor and keeps letter content & memory photos hidden in LivePreview and CreatorPreview', () => {
    renderApp();

    // No custom birthday letter editor exists on the personalization page
    expect(
      screen.queryByRole('heading', { name: /Write a personal birthday letter/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText(/Your birthday message/i)
    ).not.toBeInTheDocument();

    const [portraitInput, memoriesInput] = getFileInputs();
    fireEvent.change(portraitInput, {
      target: {
        files: [new File(['portrait'], 'ananya.jpg', { type: 'image/jpeg' })],
      },
    });
    fireEvent.change(
      screen.getByPlaceholderText('Enter their name or nickname...'),
      { target: { value: 'Ananya' } }
    );

    // Upload a memory photograph with a caption
    fireEvent.change(memoriesInput, {
      target: {
        files: [new File(['m1'], 'garden.jpg', { type: 'image/jpeg' })],
      },
    });
    fireEvent.change(screen.getByLabelText('Caption for memory 1'), {
      target: { value: 'Garden picnic' },
    });

    // LivePreview must NOT reveal hidden letter content or memory photographs
    const livePreview = screen.getByLabelText(/Their birthday story cover/i);
    expect(
      within(livePreview).queryByText(/On your special day/i)
    ).not.toBeInTheDocument();
    expect(
      within(livePreview).queryByText('Garden picnic')
    ).not.toBeInTheDocument();
    expect(
      within(livePreview).queryByAltText(/Garden picnic/i)
    ).not.toBeInTheDocument();

    // Proceed to Creator Preview via topbar
    fireEvent.click(
      screen.getByRole('button', { name: /Create Their Little Moment/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Click here to reveal/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Back to Creator Preview/i })
    );

    // Creator Preview must NOT reveal hidden letter content or memory photos,
    // while displaying the count of selected memory photographs
    expect(
      screen.queryByText(/On your special day, I hope you receive endless happiness/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByAltText(/Garden picnic/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/Selected memory photographs:/i)
    ).toHaveTextContent('Selected memory photographs: 1 (photo sealed until Chapter 4)');
    expect(
      screen.getByText(/prewritten birthday letter and any optional memories remain sealed surprises/i)
    ).toBeInTheDocument();
  });

  it('supports adding, reordering, removing memory photos and reveals them with the prewritten letter only in Stage 4', async () => {
    renderApp();

    const [portraitInput, memoriesInput] = getFileInputs();
    fireEvent.change(portraitInput, {
      target: {
        files: [new File(['portrait'], 'rohan.jpg', { type: 'image/jpeg' })],
      },
    });
    fireEvent.change(
      screen.getByPlaceholderText('Enter their name or nickname...'),
      { target: { value: 'Rohan' } }
    );

    // Reject invalid file in memories uploader
    fireEvent.change(memoriesInput, {
      target: {
        files: [new File(['pdf'], 'notes.pdf', { type: 'application/pdf' })],
      },
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      /JPG, JPEG, PNG, or WEBP/i
    );

    // Add two valid memory photos
    const mem1 = new File(['m1'], 'beach.jpg', { type: 'image/jpeg' });
    const mem2 = new File(['m2'], 'coffee.png', { type: 'image/png' });
    fireEvent.change(memoriesInput, { target: { files: [mem1, mem2] } });

    expect(screen.getByText('2/6 photos')).toBeInTheDocument();
    expect(screen.getByText('beach.jpg')).toBeInTheDocument();
    expect(screen.getByText('coffee.png')).toBeInTheDocument();

    // Add caption to first photo
    fireEvent.change(screen.getByLabelText('Caption for memory 1'), {
      target: { value: 'Sunset walk' },
    });

    // Reorder second photo earlier
    fireEvent.click(
      screen.getByRole('button', { name: /Move memory 2 earlier/i })
    );
    const orderedCards = screen.getAllByPlaceholderText('Optional caption...');
    expect(orderedCards[1]).toHaveValue('Sunset walk');

    // Remove coffee.png and verify object URL revocation
    fireEvent.click(
      screen.getByRole('button', { name: /Remove memory coffee\.png/i })
    );
    expect(URL.revokeObjectURL).toHaveBeenCalled();
    expect(screen.getByText('1/6 photos')).toBeInTheDocument();

    // Disable animated surprises too to test static preference compatibility
    fireEvent.click(screen.getByRole('switch', { name: /Animated surprises/i }));

    // Proceed directly to experience Stage 1
    fireEvent.click(
      screen.getByRole('button', { name: /Create Their Little Moment/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Click here to reveal/i })
    );

    // Stage 1: memories must NOT be revealed
    expect(
      screen.queryByLabelText('Little memories gallery')
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Yes, let’s go!/i }));

    // Stage 2: memories must NOT be revealed
    const skipBtn = await screen.findByRole('button', {
      name: /Skip challenge for accessibility/i,
    });
    expect(
      screen.queryByLabelText('Little memories gallery')
    ).not.toBeInTheDocument();
    fireEvent.click(skipBtn);

    // Stage 3: memories must NOT be revealed
    const flowerContinue = await screen.findByRole(
      'button',
      { name: /^Continue$/i },
      { timeout: 2500 }
    );
    expect(
      screen.queryByLabelText('Little memories gallery')
    ).not.toBeInTheDocument();
    fireEvent.click(flowerContinue);

    // Stage 4 before opening envelope: memories & letter still hidden
    const openLetterBtn = await screen.findByRole('button', {
      name: /Open Letter/i,
    });
    expect(
      screen.queryByLabelText('Little memories gallery')
    ).not.toBeInTheDocument();
    fireEvent.click(openLetterBtn);

    // Stage 4 after opening envelope: prewritten letter personalized with Rohan + memories gallery revealed
    expect(screen.getByText('Dear Rohan,')).toBeInTheDocument();
    expect(
      screen.getByText(/On your special day, I hope you receive endless happiness/i)
    ).toBeInTheDocument();

    const gallery = screen.getByLabelText('Little memories gallery');
    expect(within(gallery).getByText('Sunset walk')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /View memory photograph 1/i })
    );
    const dialog = screen.getByRole('dialog', {
      name: /Memory photograph viewer/i,
    });
    expect(within(dialog).getByText('Sunset walk')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Close memory viewer/i })
    );
    expect(
      screen.queryByRole('dialog', { name: /Memory photograph viewer/i })
    ).not.toBeInTheDocument();
  });
});
