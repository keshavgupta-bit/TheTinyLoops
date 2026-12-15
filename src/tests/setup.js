import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

global.TextDecoder = TextDecoder;
global.TextEncoder = TextEncoder;
global.fetch = jest.fn();
window.scrollTo = jest.fn();
window.requestAnimationFrame = (callback) => window.setTimeout(callback, 0);
