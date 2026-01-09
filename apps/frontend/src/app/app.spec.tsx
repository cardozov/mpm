import { render } from '@testing-library/react';

import App from './app';

describe('App', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<App />);
    expect(baseElement).toBeTruthy();
  });

  it('should have the MPM title', () => {
    const { getByText } = render(<App />);
    expect(getByText(/MPM - Medical Platform Manager/i)).toBeTruthy();
  });
});
