export const repo = "https://github.com/pphilfre/Kinet",
  docs = "https://docs.trykinet.com/";
const version = "2.3.6",
  installer =
    repo +
    "/releases/download/v" +
    version +
    "/Kinet-" +
    version +
    "-Setup-x64.exe";
export const release = {
  version,
  installer,
  checksum: installer + ".sha256",
  notes: repo + "/releases/tag/v" + version,
  unsigned: true,
} as const;
