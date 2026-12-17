import React from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

vi.mock('@tensorflow-models/coco-ssd', () => ({
  load: vi.fn(() => Promise.resolve({
    detect: vi.fn(() => Promise.resolve([])),
  })),
}));

vi.mock('@tensorflow/tfjs', () => ({}));

import App from './App';

test('renders the object detection heading', () => {
  render(<App />);
  expect(screen.getByText(/TensorFlow Object Detection/i)).toBeInTheDocument();
});
