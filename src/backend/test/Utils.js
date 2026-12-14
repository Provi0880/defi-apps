import { parseEther, formatEther } from "ethers";

const toWei = (num) => parseEther(num.toString());
const fromWei = (num) => formatEther(num);

export { toWei, fromWei };