import { render, screen } from '@testing-library/react';
import { vi, test, expect, describe } from 'vitest';
import { ExperiencePreview } from './ExperiencePreview';

// Mock the data module so this test doesn't depend on your real experience
// list changing size over time — we control exactly what "experiences" is.
vi.mock('@/data/experience', () => ({
    experiences: [
        { id: 1, company: 'Company A' },
        { id: 2, company: 'Company B' },
        { id: 3, company: 'Company C' },
        { id: 4, company: 'Company D' },
    ],
}));

// Mock FadeIn so it just renders its children with no animation logic —
// we're not testing the animation library here, just ExperiencePreview.
vi.mock('@/Components/animations/FadeIn', () => ({
    FadeIn: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock ExperienceTimeline so we can inspect exactly what props it receives,
// without depending on how it actually renders internally.
vi.mock('./ExperienceTimeline', () => ({
    ExperienceTimeline: ({ experiences, compact }: { experiences: unknown[]; compact: boolean }) => (
        <div data-testid="mock-timeline">
            count:{experiences.length} compact:{String(compact)}
        </div>
    ),
}));

describe('ExperiencePreview', () => {
    test('renders the section heading and description', () => {
        render(<ExperiencePreview />);
        expect(screen.getByText(/where i've worked/i)).toBeInTheDocument();
        expect(
            screen.getByText(/building production-grade software across roles and companies/i)
        ).toBeInTheDocument();
    });

    test('renders a "Full timeline" link pointing to /experience', () => {
        render(<ExperiencePreview />);
        const link = screen.getByRole('link', { name: /full timeline/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', '/experience');
    });

    test('passes only the first 2 experiences to ExperienceTimeline in compact mode', () => {
        render(<ExperiencePreview />);
        const mockTimeline = screen.getByTestId('mock-timeline');
        // This is the actual logic ExperiencePreview owns: experiences.slice(0, 2)
        expect(mockTimeline).toHaveTextContent('count:2');
        expect(mockTimeline).toHaveTextContent('compact:true');
    });
});
