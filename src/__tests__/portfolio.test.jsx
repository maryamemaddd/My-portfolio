import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../components/Navbar';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';
import { personalInfo } from '../data/portfolio';

describe('Theme toggle in Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('toggles between dark and light themes and persists selection', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggleButtons = screen.getAllByRole('button', {
      name: /switch to (light|dark) mode/i,
    });

    expect(document.documentElement.classList.contains('dark')).toBe(true);

    await user.click(toggleButtons[0]);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light');

    await user.click(toggleButtons[0]);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');
  });
});

describe('Projects section', () => {
  it('renders all projects, keeps EventOps imageless, filters categories, and opens/closes modal', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    expect(
      screen.getByText(/GenoScene — AI-Powered Forensic DNA Phenotyping Platform/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Buyora — Full-Stack E-Commerce Web Application/i)).toBeInTheDocument();
    expect(
      screen.getByText(/EventOps — Full-Stack Event Management & Ticketing Platform/i)
    ).toBeInTheDocument();

    // EventOps must not have an image element
    expect(
      screen.queryByAltText(/EventOps — Full-Stack Event Management & Ticketing Platform/i)
    ).not.toBeInTheDocument();

    // Filter by AI / ML
    await user.click(screen.getByRole('button', { name: 'AI / ML' }));
    await waitFor(() => {
      expect(
        screen.queryByText(/Buyora — Full-Stack E-Commerce Web Application/i)
      ).not.toBeInTheDocument();
    });
    expect(
      screen.getByText(/GenoScene — AI-Powered Forensic DNA Phenotyping Platform/i)
    ).toBeInTheDocument();

    // Filter back to All
    await user.click(screen.getByRole('button', { name: 'All' }));
    await waitFor(() => {
      expect(
        screen.getByText(/EventOps — Full-Stack Event Management & Ticketing Platform/i)
      ).toBeInTheDocument();
    });

    // Open modal via Specs & Pipeline button and close with Escape
    const specButtons = screen.getAllByRole('button', { name: /specs & pipeline/i });
    await user.click(specButtons[0]);
    expect(screen.getByRole('button', { name: /close modal/i })).toBeInTheDocument();
    expect(screen.getByText(/System Architecture & Execution Pipeline/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /close modal/i })).not.toBeInTheDocument();
    });
  });
});

describe('Contact section', () => {
  it('copies email address to clipboard on copy button click', async () => {
    const user = userEvent.setup();
    const writeTextSpy = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);

    render(<Contact />);

    const copyBtn = screen.getByRole('button', { name: /copy email address/i });
    await user.click(copyBtn);

    expect(writeTextSpy).toHaveBeenCalledWith(personalInfo.email);
    expect(screen.getByText('Copied')).toBeInTheDocument();
  });
});
