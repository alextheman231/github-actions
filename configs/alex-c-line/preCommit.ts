import type { PreCommitConfig } from "alex-c-line/configs";

const preCommitConfig: PreCommitConfig = {
  packageManager: "pnpm",
  steps: [
    "build",
    "format",
    async (stepRunner) => {
      await stepRunner`pdm run format`;
    },
    "lint",
    async (stepRunner) => {
      await stepRunner`pdm run lint`;
      await stepRunner`gh actions-lock --verify`;
    },
  ],
};

export default preCommitConfig;
