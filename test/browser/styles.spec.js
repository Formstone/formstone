import { expect, test } from '@playwright/test';
import { result } from './helpers.js';

test.describe('Styles', () => {
  test('Library styles leave consumer display, box-sizing, transitions and selection alone', async ({ page }) => {
    let r = await result(page, 'styles-consumer.html');

    expect(r.errors).toEqual([]);

    // Navigation: consumer display survives; closed content has no transform (fixed children still work)
    expect(r.navClosed).toEqual({
      handle: 'inline-flex',
      nav: 'flex',
      navBoxSizing: 'border-box',
      content: 'flex',
      contentTransform: 'none'
    });
    expect(r.navOpen).toEqual({ contentTransform: true });
    expect(r.navReclosed).toEqual({ contentTransform: 'none' });

    // Tabs: active panel keeps its own display, inactive panels hide, mobile tab hidden outside mobile
    expect(r.tabs).toEqual({ tabBoxSizing: 'content-box', active: 'grid', inactive: 'none', mobileTab: 'none' });
    expect(r.tabsSwitched).toEqual({ p1: 'none', p2: 'grid' });

    // Background: consumer transitions on the target survive
    expect(r.background).toEqual({ transition: 'color' });

    // Modal: consumer content stays selectable and keeps its box-sizing; generated chrome is sized by variables
    expect(r.modal).toEqual({ selectable: true, boxSizing: 'content-box', closeBoxSizing: 'border-box', closeWidth: '40px' });
  });
});
