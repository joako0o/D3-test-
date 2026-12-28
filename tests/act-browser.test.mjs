import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { revealSelectedAct } from '../js/sections/act-browser.js';

function createViewport({ left, right }, { left: itemLeft, right: itemRight }) {
  const { window } = new JSDOM('<div id="list"><button id="item"></button></div>');
  const list = window.document.getElementById('list');
  const item = window.document.getElementById('item');
  list.getBoundingClientRect = () => ({ left, right, top: 0, bottom: 100, width: right - left, height: 100 });
  item.getBoundingClientRect = () => ({
    left: itemLeft,
    right: itemRight,
    top: 0,
    bottom: 40,
    width: itemRight - itemLeft,
    height: 40,
  });
  return { window, list, item };
}

test('mobile act selection reveals a selected card beyond the horizontal viewport', () => {
  const { window, list, item } = createViewport({ left: 10, right: 300 }, { left: 350, right: 500 });
  list.scrollLeft = 0;
  revealSelectedAct(list, item, 'horizontal');
  assert.equal(list.scrollLeft, 200);
  window.close();
});

test('mobile act selection minimally reveals a card clipped at the left edge', () => {
  const { window, list, item } = createViewport({ left: 10, right: 300 }, { left: -30, right: 120 });
  list.scrollLeft = 200;
  revealSelectedAct(list, item, 'horizontal');
  assert.equal(list.scrollLeft, 160);
  window.close();
});

test('a selected act already inside the list viewport does not move the horizontal rail', () => {
  const { window, list, item } = createViewport({ left: 10, right: 300 }, { left: 80, right: 180 });
  list.scrollLeft = 40;
  revealSelectedAct(list, item, 'horizontal');
  assert.equal(list.scrollLeft, 40);
  window.close();
});
