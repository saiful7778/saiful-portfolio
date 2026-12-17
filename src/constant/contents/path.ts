import * as msg from "#paraglide/messages";

export const PATHS: Array<{
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  links: Array<{
    label: string;
    to: string;
  }>;
}> = [
  {
    id: "hiring",
    eyebrow: msg.hiring_eyebrow(),
    title: msg.hiring_title(),
    body: msg.hiring_body(),
    links: [
      {
        label: msg.hiring_link_1_label(),
        to: "/work",
      },
      {
        label: msg.hiring_link_2_label(),
        to: "/stack",
      },
      {
        label: msg.hiring_link_3_label(),
        to: "/about",
      },
    ],
  },
  {
    id: "idea",
    eyebrow: msg.idea_eyebrow(),
    title: msg.idea_title(),
    body: msg.idea_body(),
    links: [
      {
        label: msg.idea_link_1_label(),
        to: "/services",
      },
      {
        label: msg.idea_link_2_label(),
        to: "/contact",
      },
    ],
  },
];
