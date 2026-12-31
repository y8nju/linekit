import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  LkTheme,
  accentStyle,
  hexToRgbChannels,
  parseAccentColor,
  rgbChannelsToHex,
} from '../src/index.js';

describe('parseAccentColor', () => {
  it('parses hex colors with and without #', () => {
    expect(parseAccentColor('#2563eb')).toEqual({ r: 37, g: 99, b: 235 });
    expect(parseAccentColor('2563EB')).toEqual({ r: 37, g: 99, b: 235 });
    expect(parseAccentColor('#36c')).toEqual({ r: 51, g: 102, b: 204 });
    expect(parseAccentColor('#2563eb80')).toEqual({ r: 37, g: 99, b: 235 });
  });

  it('parses rgb() and raw channels', () => {
    expect(parseAccentColor('rgb(37, 99, 235)')).toEqual({
      r: 37,
      g: 99,
      b: 235,
    });
    expect(parseAccentColor('rgba(37, 99, 235, 0.5)')).toEqual({
      r: 37,
      g: 99,
      b: 235,
    });
    expect(parseAccentColor('37, 99, 235')).toEqual({ r: 37, g: 99, b: 235 });
  });

  it('rejects unparseable or out-of-range colors', () => {
    expect(parseAccentColor('rebeccapurple')).toBeNull();
    expect(parseAccentColor('#12345')).toBeNull();
    expect(parseAccentColor('300, 0, 0')).toBeNull();
    expect(parseAccentColor('')).toBeNull();
  });
});

describe('channel conversion helpers', () => {
  it('converts hex to channels and back', () => {
    expect(hexToRgbChannels('#2563eb')).toBe('37, 99, 235');
    expect(hexToRgbChannels('nope')).toBeNull();
    expect(rgbChannelsToHex('37, 99, 235')).toBe('#2563eb');
    expect(rgbChannelsToHex('#36c')).toBe('#3366cc');
    expect(rgbChannelsToHex('nope')).toBeNull();
  });

  it('accentStyle sets --lk-accent-rgb, empty for invalid colors', () => {
    expect(accentStyle('#2563eb')).toEqual({
      '--lk-accent-rgb': '37, 99, 235',
    });
    expect(accentStyle('150, 24, 120')).toEqual({
      '--lk-accent-rgb': '150, 24, 120',
    });
    expect(accentStyle('not-a-color')).toEqual({});
  });
});

describe('LkTheme', () => {
  it('scopes a hex accent to its subtree', () => {
    render(
      <LkTheme accent="#2563eb" data-testid="themed">
        content
      </LkTheme>
    );
    const el = screen.getByTestId('themed');
    expect(el).toHaveClass('lk-theme');
    expect(el.style.getPropertyValue('--lk-accent-rgb')).toBe('37, 99, 235');
    expect(el).not.toHaveAttribute('data-theme');
  });

  it('supports dark containers and merges className/style', () => {
    render(
      <LkTheme
        accent="37, 99, 235"
        theme="dark"
        className="extra"
        style={{ padding: 20 }}
        data-testid="dark"
      >
        content
      </LkTheme>
    );
    const el = screen.getByTestId('dark');
    expect(el).toHaveClass('lk-theme', 'extra');
    expect(el).toHaveAttribute('data-theme', 'dark');
    expect(el.style.getPropertyValue('--lk-accent-rgb')).toBe('37, 99, 235');
    expect(el.style.padding).toBe('20px');
  });

  it('falls back to the default red for missing/invalid accents', () => {
    render(
      <>
        <LkTheme data-testid="plain">a</LkTheme>
        <LkTheme accent="bogus" data-testid="invalid">
          b
        </LkTheme>
      </>
    );
    expect(
      screen.getByTestId('plain').style.getPropertyValue('--lk-accent-rgb')
    ).toBe('');
    expect(
      screen.getByTestId('invalid').style.getPropertyValue('--lk-accent-rgb')
    ).toBe('');
  });
});
