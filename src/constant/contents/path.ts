import * as msg from "#paraglide/messages";

export const PATHS = (): Array<{
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  links: Array<{
    label: string;
    to: string;
  }>;
}> => [
  {
    id: "hiring",
    eyebrow: msg.home_hiring_eyebrow(),
    title: msg.home_hiring_title(),
    body: msg.home_hiring_body(),
    links: [
      {
        label: msg.nav_work(),
        to: "/works",
      },
      {
        label: msg.nav_stack(),
        to: "/stack",
      },
      {
        label: msg.nav_about(),
        to: "/about",
      },
    ],
  },
  {
    id: "idea",
    eyebrow: msg.home_idea_eyebrow(),
    title: msg.home_idea_title(),
    body: msg.home_idea_body(),
    links: [
      {
        label: msg.nav_services(),
        to: "/services",
      },
      {
        label: msg.home_idea_contact_label(),
        to: "/contact",
      },
    ],
  },
];
