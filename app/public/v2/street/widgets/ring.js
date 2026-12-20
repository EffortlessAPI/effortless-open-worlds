// Ring: a favorite colour colours the outside of a person's picture; a colour the browser does not know is said, not drawn.
// Words kept here: plan.people[].color (hasFavoriteColor).
import { mk } from '../scene/svg.js';

function buildBody(body) {
        // The outside of the picture, coloured with the person's favorite color when they have one (see syncPeople).
        mk('circle', { class: 'fav-edge', r: 22 }, body);
        mk('circle', { class: 'fav', r: 19.5 }, body);
}

function syncActor(q, p) {
      // A favorite color (any color the browser knows: a name, #rrggbb ...) colours the outside of the picture; one it does not know is said, not drawn.
      const color = q.color && CSS.supports('color', q.color) ? q.color : null;
      p.g.classList.toggle('has-color', !!color);
      color ? p.g.style.setProperty('--fav', color) : p.g.style.removeProperty('--fav');
      const colorSaid = q.color ? (color ? `favorite color ${q.color}` : `says their favorite color is ${q.color}, which is not a color the street knows`) : '';
  p.colorSaid = colorSaid;
}

export default {
  id: 'ring',
  roles: { requires: ['the favorite color property (the catalog\'s `color` role)'], supports: ['dwelling'] },
  install() {},
  buildBody, syncActor,
};
