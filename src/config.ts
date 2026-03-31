import fs from "fs";
import os from "os";
import path from "path";

type RawConfig = {
  db_url: string;
  current_user_name?: string;
};

export type Config = {
  dbUrl: string;
  currentUserName?: string;
};

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(cfg: Config): void {
  const rawConfig: RawConfig = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };

  fs.writeFileSync(getConfigFilePath(), JSON.stringify(rawConfig, null, 2));
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig.db_url || typeof rawConfig.db_url !== "string") {
    throw new Error("Config file must have a db_url string");
  }

  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };
}

export function readConfig(): Config {
  const configFile = fs.readFileSync(getConfigFilePath(), "utf-8");
  const parsed = JSON.parse(configFile);
  return validateConfig(parsed);
}

export function setUser(userName: string): void {
  const currentConfig = readConfig();
  writeConfig({
    ...currentConfig,
    currentUserName: userName,
  });
}
