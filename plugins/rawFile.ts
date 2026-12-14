// 文件导入成字符串
import fs from "fs";
export default function () {
  return {
    name: "raw-file",
    transform(_: string, id: string) {
      if (/\?raw$/.test(id)) {
        const raw = fs.readFileSync(id.replace(/\?raw$/, ""));
        return {
          code: `export default \`${raw}\``,
        };
      }
    },
  };
}
