import * as msg from "#paraglide/messages";

export const DEPLOYMENT_PLATFORMS: Array<{ title: string; body: string }> = [
  {
    title: msg.deploy_platfrom_1_title(),
    body: msg.deploy_platfrom_1_body(),
  },
  {
    title: msg.deploy_platfrom_2_title(),
    body: msg.deploy_platfrom_2_body(),
  },
  {
    title: msg.deploy_platfrom_3_title(),
    body: msg.deploy_platfrom_3_body(),
  },
];

export function deploymentPlatformsMd() {
  return [
    "### Deployment patterns",
    "",
    ...DEPLOYMENT_PLATFORMS.map((p) => `- **${p.title}:** ${p.body}`),
  ].join("\n");
}
