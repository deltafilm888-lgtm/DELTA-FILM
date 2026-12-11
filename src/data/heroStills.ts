import lake from '../assets/images/zippo-brown-eyes-lake.webp';
import tree from '../assets/images/brown-eyes/tree-musician.webp';
import canyon from '../assets/images/brown-eyes/canyon.webp';
import alpine from '../assets/images/brown-eyes/alpine-lake.webp';
import horse from '../assets/images/brown-eyes/horse-portrait.webp';
import road from '../assets/images/brown-eyes/mountain-road.webp';
import dinner from '../assets/images/brown-eyes/dinner.webp';
import portrait from '../assets/images/brown-eyes/red-portrait.webp';

import lake480 from '../assets/images/brown-eyes-responsive/zippo-brown-eyes-lake-480.webp';
import lake800 from '../assets/images/brown-eyes-responsive/zippo-brown-eyes-lake-800.webp';
import lake1280 from '../assets/images/brown-eyes-responsive/zippo-brown-eyes-lake-1280.webp';
import lake1920 from '../assets/images/brown-eyes-responsive/zippo-brown-eyes-lake-1920.webp';
import tree480 from '../assets/images/brown-eyes-responsive/tree-musician-480.webp';
import tree800 from '../assets/images/brown-eyes-responsive/tree-musician-800.webp';
import tree1280 from '../assets/images/brown-eyes-responsive/tree-musician-1280.webp';
import tree1920 from '../assets/images/brown-eyes-responsive/tree-musician-1920.webp';
import canyon480 from '../assets/images/brown-eyes-responsive/canyon-480.webp';
import canyon800 from '../assets/images/brown-eyes-responsive/canyon-800.webp';
import canyon1280 from '../assets/images/brown-eyes-responsive/canyon-1280.webp';
import canyon1920 from '../assets/images/brown-eyes-responsive/canyon-1920.webp';
import alpine480 from '../assets/images/brown-eyes-responsive/alpine-lake-480.webp';
import alpine800 from '../assets/images/brown-eyes-responsive/alpine-lake-800.webp';
import alpine1280 from '../assets/images/brown-eyes-responsive/alpine-lake-1280.webp';
import alpine1920 from '../assets/images/brown-eyes-responsive/alpine-lake-1920.webp';
import horse480 from '../assets/images/brown-eyes-responsive/horse-portrait-480.webp';
import horse800 from '../assets/images/brown-eyes-responsive/horse-portrait-800.webp';
import horse1280 from '../assets/images/brown-eyes-responsive/horse-portrait-1280.webp';
import horse1920 from '../assets/images/brown-eyes-responsive/horse-portrait-1920.webp';
import road480 from '../assets/images/brown-eyes-responsive/mountain-road-480.webp';
import road800 from '../assets/images/brown-eyes-responsive/mountain-road-800.webp';
import road1280 from '../assets/images/brown-eyes-responsive/mountain-road-1280.webp';
import road1920 from '../assets/images/brown-eyes-responsive/mountain-road-1920.webp';
import dinner480 from '../assets/images/brown-eyes-responsive/dinner-480.webp';
import dinner800 from '../assets/images/brown-eyes-responsive/dinner-800.webp';
import dinner1280 from '../assets/images/brown-eyes-responsive/dinner-1280.webp';
import dinner1920 from '../assets/images/brown-eyes-responsive/dinner-1920.webp';
import portrait480 from '../assets/images/brown-eyes-responsive/red-portrait-480.webp';
import portrait800 from '../assets/images/brown-eyes-responsive/red-portrait-800.webp';
import portrait1280 from '../assets/images/brown-eyes-responsive/red-portrait-1280.webp';
import portrait1920 from '../assets/images/brown-eyes-responsive/red-portrait-1920.webp';

function sources(small: string, medium: string, large: string, wide: string) {
  return {
    src: large,
    srcSet: `${small} 480w, ${medium} 800w, ${large} 1280w, ${wide} 1920w`,
  };
}

// Keys are the same Vite-resolved URLs stored on the Brown Eyes project.
export const heroStillSources: Record<string, { src: string; srcSet: string }> = {
  [lake]: sources(lake480, lake800, lake1280, lake1920),
  [tree]: sources(tree480, tree800, tree1280, tree1920),
  [canyon]: sources(canyon480, canyon800, canyon1280, canyon1920),
  [alpine]: sources(alpine480, alpine800, alpine1280, alpine1920),
  [horse]: sources(horse480, horse800, horse1280, horse1920),
  [road]: sources(road480, road800, road1280, road1920),
  [dinner]: sources(dinner480, dinner800, dinner1280, dinner1920),
  [portrait]: sources(portrait480, portrait800, portrait1280, portrait1920),
};
