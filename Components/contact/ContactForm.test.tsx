import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, test, expect, describe, afterEach } from 'vitest';
import { ContactForm } from './ContactForm';

// Helper: fills all fields with valid data
async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
    await user.type(screen.getByLabelText(/name/i), 'Ved Sahu');
    await user.type(screen.getByLabelText(/email/i), 'ved@example.com');
    await user.type(
        screen.getByLabelText(/message/i),
        'This is a valid test message that is definitely over twenty characters long.'
    );
}

describe('ContactForm', () => {
    // Reset any mocked fetch between tests so they don't leak into each other
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('renders all fields and the submit button', () => {
        render(<ContactForm />);
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
    });

    test('shows validation errors when submitted empty', async () => {
        const user = userEvent.setup();
        render(<ContactForm />);

        await user.click(screen.getByRole('button', { name: /send message/i }));

        expect(await screen.findByText(/name must be at least 2 characters/i)).toBeInTheDocument();
        expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument();
        expect(await screen.findByText(/message must be at least 20 characters/i)).toBeInTheDocument();
    });

    test('shows an error for an invalid email format', async () => {
        const user = userEvent.setup();
        render(<ContactForm />);

        await user.type(screen.getByLabelText(/name/i), 'Ved Sahu');
        await user.type(screen.getByLabelText(/email/i), 'not-an-email');
        await user.type(
            screen.getByLabelText(/message/i),
            'This is a valid test message that is definitely over twenty characters long.'
        );
        await user.click(screen.getByRole('button', { name: /send message/i }));

        expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument();
    });

    test('shows an error when message is too short', async () => {
        const user = userEvent.setup();
        render(<ContactForm />);

        await user.type(screen.getByLabelText(/name/i), 'Ved Sahu');
        await user.type(screen.getByLabelText(/email/i), 'ved@example.com');
        await user.type(screen.getByLabelText(/message/i), 'Too short');
        await user.click(screen.getByRole('button', { name: /send message/i }));

        expect(await screen.findByText(/message must be at least 20 characters/i)).toBeInTheDocument();
    });

    test('submits successfully and shows the success message', async () => {
        // Mock the network call so the test doesn't hit a real API
        global.fetch = vi.fn().mockResolvedValue({ ok: true });

        const user = userEvent.setup();
        render(<ContactForm />);

        await fillValidForm(user);
        await user.click(screen.getByRole('button', { name: /send message/i }));

        expect(await screen.findByText(/message sent!/i)).toBeInTheDocument();

        // Also verify it actually called the right endpoint with the right data
        expect(fetch).toHaveBeenCalledWith(
            '/api/contact',
            expect.objectContaining({
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            })
        );
    });

    test('shows an error message when the request fails', async () => {
        global.fetch = vi.fn().mockResolvedValue({ ok: false });

        const user = userEvent.setup();
        render(<ContactForm />);

        await fillValidForm(user);
        await user.click(screen.getByRole('button', { name: /send message/i }));

        expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
    });
});
