// ==UserScript==
// @name         9GAG Precise Vote Buttons
// @namespace    https://github.com/nipponcheesecake
// @version      1.0.3
// @description  Upvote/downvote on 9GAG only registers when you click the arrow icon itself, not the empty space around it.
// @author       Cheese__Cake
// @license      MIT
// @match        https://9gag.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=9gag.com
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const VOTE_GROUP = "ul.btn-vote";
  const VOTE_BUTTON = "a.upvote, a.downvote";
  const ARROW_ICONS = "a.upvote .ui-base-icon, a.downvote .ui-base-icon";
  const EVENTS = ["click", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"];

  function getPoint(event) {
    if (event.changedTouches && event.changedTouches.length) {
      return event.changedTouches[0];
    }
    return event;
  }

  function isOnArrow(group, x, y) {
    for (const icon of group.querySelectorAll(ARROW_ICONS)) {
      const r = icon.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        return true;
      }
    }
    return false;
  }

  function handler(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const group = target.closest(VOTE_GROUP);
    if (!group || !group.querySelector(VOTE_BUTTON)) return;
    if (event.type === "click" && event.detail === 0) return;

    const { clientX, clientY } = getPoint(event);
    if (isOnArrow(group, clientX, clientY)) return;
    if (event.type === "click") event.preventDefault();
  }

  for (const type of EVENTS) {
    window.addEventListener(type, handler, true);
  }

  const style = document.createElement("style");
  style.textContent = `
        ${VOTE_GROUP}:has(a.upvote) {
            cursor: default !important;
        }
        ${VOTE_GROUP}:has(a.upvote) li {
            pointer-events: none !important;
        }
        ${VOTE_GROUP}:has(a.upvote) li:hover {
            background-color: transparent !important;
        }
        ${VOTE_GROUP} a.upvote .ui-base-icon,
        ${VOTE_GROUP} a.downvote .ui-base-icon {
            pointer-events: auto !important;
            cursor: pointer !important;
        }
        ${VOTE_GROUP} a.upvote .ui-base-icon:hover,
        ${VOTE_GROUP} a.downvote .ui-base-icon:hover {
            border-radius: 50%;
            box-shadow: 0 0 0 4px var(--palette-text-foreground-hover);
        }
    `;

  (document.head || document.documentElement).appendChild(style);
})();
