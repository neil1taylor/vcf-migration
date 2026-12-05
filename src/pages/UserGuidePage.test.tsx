import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { UserGuidePage } from './UserGuidePage';

function renderText(): string {
  const { container } = render(
    <MemoryRouter>
      <UserGuidePage />
    </MemoryRouter>
  );
  return container.textContent ?? '';
}

describe('UserGuidePage facts match the code and docs/user-guide', () => {
  it('states 20 default risks across 6 categories', () => {
    const text = renderText();
    expect(text).toContain('20 common migration risks across 6 categories');
    expect(text).not.toContain('13 common migration risks');
  });

  it('lists shared disks as a blocker, not a warning', () => {
    const text = renderText();
    expect(text).toMatch(/shared \(multi-writer\) disks[^.]*blocker/i);
  });

  it('states the 0.25 day per VM wave minimum', () => {
    expect(renderText()).toContain('0.25 day per VM');
  });

  it('states the bundled discounts, including Enterprise Agreement', () => {
    const text = renderText();
    expect(text).toContain('1-Year Reserved (20%)');
    expect(text).toContain('3-Year Reserved (40%)');
    expect(text).toContain('Enterprise Agreement (30%)');
    expect(text).not.toContain('~35%');
  });

  it('has no keyboard shortcut section', () => {
    expect(renderText()).not.toMatch(/keyboard shortcuts/i);
  });
});
