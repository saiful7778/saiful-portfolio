import * as msg from "#paraglide/messages";

export const DEPLOYMENT_PLATFORMS = (): Array<{
  title: string;
  body: string;
}> => [
  {
    title: msg.deploy_platform_1_title(),
    body: msg.deploy_platform_1_body(),
  },
  {
    title: msg.deploy_platform_2_title(),
    body: msg.deploy_platform_2_body(),
  },
  {
    title: msg.deploy_platform_3_title(),
    body: msg.deploy_platform_3_body(),
  },
];

export function deploymentPlatformsMd() {
  return [
    "### Deployment patterns",
    "",
    ...DEPLOYMENT_PLATFORMS().map((p) => `- **${p.title}:** ${p.body}`),
  ].join("\n");
}
