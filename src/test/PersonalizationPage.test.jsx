import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { App } from '../App';

function getFileInput() {
  return document.querySelector('input[type="file"]');
}

describe('PersonalizationPage (Phase 1)', () => {
  it('renders hero, upload section, name input, live preview, and disabled CTA', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /A Little Moment, Made Just for Someone Special/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /First, choose their picture/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /And what should we call them\?/i })
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText('Enter their name or nickname...')
    ).toBeInTheDocument();

    const cta = screen.getByRole('button', {
      name: /Create Their Little Moment/i,
    });
    expect(cta).toBeDisabled();

    // No hardcoded recipient name should appear in live preview
    const preview = screen.getByLabelText(/Their birthday story cover/i);
    expect(
      within(preview).getByText(/A birthday surprise waiting for a name/i)
    ).toBeInTheDocument();
  });

  it('supports photo upload, replacement with object URL revocation, and removal', () => {
    render(<App />);

    const fileInput = getFileInput();
    const firstPhoto = new File(['photo-1'], 'maya.jpg', {
      type: 'image/jpeg',
    });

    fireEvent.change(fileInput, { target: { files: [firstPhoto] } });

    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    expect(screen.getByText('maya.jpg')).toBeInTheDocument();

    const imgs = screen.getAllByRole('img');
    expect(imgs.length).toBeGreaterThanOrEqual(2);
    expect(imgs[0]).toHaveAttribute('src', 'blob:http://localhost/mock-photo-1');

    // Replace photo
    const secondPhoto = new File(['photo-2'], 'maya-smile.webp', {
      type: 'image/webp',
    });
    fireEvent.change(fileInput, { target: { files: [secondPhoto] } });

    expect(URL.revokeObjectURL).toHaveBeenCalledWith(
      'blob:http://localhost/mock-photo-1'
    );
    expect(URL.createObjectURL).toHaveBeenCalledTimes(2);
    expect(screen.getByText('maya-smile.webp')).toBeInTheDocument();

    // Remove photo
    const removeButton = screen.getByRole('button', {
      name: /Remove uploaded photograph/i,
    });
    fireEvent.click(removeButton);

    expect(URL.revokeObjectURL).toHaveBeenCalledWith(
      'blob:http://localhost/mock-photo-2'
    );
    expect(
      screen.getByText(/Choose a photograph or drag it here/i)
    ).toBeInTheDocument();
  });

  it('rejects invalid file formats with a friendly error message', () => {
    render(<App />);

    const fileInput = getFileInput();
    const invalidFile = new File(['pdf-bytes'], 'birthday.pdf', {
      type: 'application/pdf',
    });

    fireEvent.change(fileInput, { target: { files: [invalidFile] } });

    expect(screen.getByRole('alert')).toHaveTextContent(
      /JPG, JPEG, PNG, or WEBP/i
    );
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });

  it('validates whitespace-only names, updates preview immediately, and enables CTA only when valid', () => {
    render(<App />);

    const nameInput = screen.getByPlaceholderText(
      'Enter their name or nickname...'
    );
    const cta = screen.getByRole('button', {
      name: /Create Their Little Moment/i,
    });

    // Whitespace-only name should trigger error on blur and keep CTA disabled
    fireEvent.change(nameInput, { target: { value: '   ' } });
    fireEvent.blur(nameInput);
    expect(screen.getByRole('alert')).toHaveTextContent(
      /enter their name or nickname/i
    );
    expect(cta).toBeDisabled();

    // Valid name updates live preview immediately, still disabled without photo
    fireEvent.change(nameInput, { target: { value: '  Meera  ' } });
    const preview = screen.getByLabelText(/Their birthday story cover/i);
    expect(
      within(preview).getByText('Happy Birthday, Meera')
    ).toBeInTheDocument();
    expect(cta).toBeDisabled();

    // Upload valid photo -> CTA enables
    const fileInput = getFileInput();
    const photo = new File(['img'], 'meera.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [photo] } });

    expect(cta).toBeEnabled();

    // Clicking CTA transitions to local draft handoff summary with only Click here to reveal
    fireEvent.click(cta);
    expect(
      screen.getByText(/Local draft prepared · Not yet saved to server/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Ready for Meera’s keepsake surprise/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Click here to reveal/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Continue to Creator Preview/i })
    ).not.toBeInTheDocument();
  });

  it('allows toggling future atmosphere preferences', () => {
    render(<App />);

    const musicSwitch = screen.getByRole('switch', {
      name: /Background music/i,
    });
    expect(musicSwitch).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(musicSwitch);
    expect(musicSwitch).toHaveAttribute('aria-checked', 'false');
  });

  it('reveals Stage 1 directly via Click here to reveal and returns home via top Home button', async () => {
    render(<App />);

    const fileInput = getFileInput();
    fireEvent.change(fileInput, {
      target: { files: [new File(['img'], 'aria.png', { type: 'image/png' })] },
    });
    fireEvent.change(
      screen.getByPlaceholderText('Enter their name or nickname...'),
      { target: { value: 'Aria' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Create Their Little Moment/i })
    );

    const revealBtn = screen.getByRole('button', {
      name: /Click here to reveal/i,
    });
    fireEvent.click(revealBtn);

    expect(
      await screen.findByRole('heading', { name: /Hey, Aria!/i })
    ).toBeInTheDocument();

    const homeBtn = screen.getByRole('button', { name: /Go to Home page/i });
    fireEvent.click(homeBtn);

    expect(
      await screen.findByRole('heading', {
        name: /A Little Moment, Made Just for Someone Special/i,
      })
    ).toBeInTheDocument();
  });
});
