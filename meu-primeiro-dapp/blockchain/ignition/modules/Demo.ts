import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const JAN_1ST_2030 = 1893456000;
const ONE_GWEI: bigint = 1_000_000_000n;

const DemoModule = buildModule("DemoModule", (m) => {
  const demo = m.contract("Demo", [], {});

  return { demo };
});

export default DemoModule;
