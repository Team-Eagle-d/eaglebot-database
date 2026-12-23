#!/usr/bin/env bun

import { existsSync } from "node:fs";
import { copyFile } from "node:fs/promises";
import { readFile } from "node:fs/promises";
import { cp } from "node:fs/promises";
import { writeFile } from "node:fs/promises";
import { dirname, join, parse, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

function findRootDirectory(directory:string):string | undefined {
    const root = parse(directory).root;
    let cur = directory;

    while(true) {
        if(existsSync(join(cur, "./package.json"))) {
            return cur;
        }

        if(root === cur) {
            return;
        }

        cur = dirname(cur);
    }
}

const KYSELY_CONFIG_NAME = "kysely.config.ts";
const MIGRATION_FOLDER_NAME = "migrations";

const FILE_PATH = fileURLToPath(import.meta.url);
const LIB_PATH = resolve(dirname(FILE_PATH), "..");
const THIS_KYSELY_CONFIG = join(LIB_PATH, KYSELY_CONFIG_NAME);

const PACKAGE_SCRIPT = {
    "make": "bun x --bun kysely-ctl migrate:make",
    "migrate": "bun x --bun kysely-ctl migrate:latest",
    "rollback": "bun x --bun kysely-ctl migrate:rollback",
    "up": "bun x --bun kysely-ctl migrate:up",
    "down": "bun x --bun kysely-ctl migrate",
    "list": "bun x --bun kysely-ctl migrate:list"
} as const;

const _root = findRootDirectory(process.cwd());

if(!_root) {
    throw new Error("루트 프로젝트 디렉터리를 찾을 수 없습니다.");
}

const CUR_ROOT_PATH = _root;

const {
    positionals
} = parseArgs({
    args: process.argv.slice(2),
    options: {},
    strict: true,
    allowPositionals: true
});

if(positionals[0] === "init") {
    await copyFile(
        THIS_KYSELY_CONFIG,
        join(CUR_ROOT_PATH, KYSELY_CONFIG_NAME)
    );

    await cp(
        join(LIB_PATH, MIGRATION_FOLDER_NAME),
        join(CUR_ROOT_PATH, MIGRATION_FOLDER_NAME),
        { recursive: true }
    );

    const curRootPackagePath = join(CUR_ROOT_PATH, "./package.json");

    const packageJson = JSON.parse(
        await readFile(curRootPackagePath, "utf8")
    );

    packageJson.scripts = {
        ...packageJson.scripts,
        ...PACKAGE_SCRIPT
    };

    await writeFile(
        curRootPackagePath,
        JSON.stringify(packageJson, null, 4)
    );
}
