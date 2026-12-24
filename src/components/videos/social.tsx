import { siFacebook, siGithub, siInstagram, siTiktok } from "simple-icons";
import { profile } from "@/data/site";

type Mark = { face: string[]; sides: string[] };

const socials: {
  id: string;
  name: string;
  path: string;
  handle: string;
  url: string;
  mark: Mark;
}[] = [
  {
    id: "instagram",
    name: "Instagram",
    path: siInstagram.path,
    ...profile.instagram,
    mark: { face: ["#ffb24a", "#f0436e", "#a04cf5"], sides: ["#6d1f86"] },
  },
  {
    id: "tiktok",
    name: "TikTok",
    path: siTiktok.path,
    handle: "@ahmedkhaledhussein",
    url: "https://www.tiktok.com/@ahmedkhaledhussein",
    mark: { face: ["#d9d9de", "#f3f3f5", "#ffffff"], sides: ["#fe2c55", "#25f4ee"] },
  },
  {
    id: "facebook",
    name: "Facebook",
    path: siFacebook.path,
    ...profile.facebook,
    mark: { face: ["#2f74f5", "#4a8bff", "#7db0ff"], sides: ["#123f9c"] },
  },
  {
    id: "github",
    name: "GitHub",
    path: siGithub.path,
    ...profile.github,
    mark: { face: ["#c9c7d1", "#e9e8ee", "#ffffff"], sides: ["#5c5a68"] },
  },
];

const DEPTH = [8, 7, 6, 5, 4, 3, 2, 1];

/** A logo with thickness: copies of the outline stacked behind the lit face. */
function Mark({ id, path, mark }: { id: string; path: string; mark: Mark }) {
  const [side, rim] = mark.sides;
  return (
    <svg className="v-mark" viewBox="-1 -1 27 27" aria-hidden="true">
      <defs>
        <linearGradient id={`v-${id}`} x1="0" y1="1" x2="0.8" y2="0">
          {mark.face.map((color, index) => (
            <stop key={color} offset={index / 2} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={`v-${id}-light`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {rim ? <path d={path} fill={rim} transform="translate(-0.7 -0.4)" /> : null}
      {DEPTH.map((step) => (
        <path
          key={step}
          d={path}
          fill={side}
          transform={`translate(${step * 0.15} ${step * 0.18})`}
        />
      ))}
      <path d={path} fill={`url(#v-${id})`} />
      <path d={path} fill="none" stroke={`url(#v-${id}-light)`} strokeWidth="0.35" />
    </svg>
  );
}

export function Socials() {
  return socials.map(({ id, name, path, handle, url, mark }) => (
    <a className="v-social" href={url} target="_blank" rel="noreferrer" data-brand={id} key={id}>
      <span className="v-glass" />
      <Mark id={id} path={path} mark={mark} />
      <span className="v-go" aria-hidden="true">
        ↗
      </span>
      <span className="v-name" dir="ltr">
        <b>{name}</b>
        <small>{handle}</small>
      </span>
    </a>
  ));
}
