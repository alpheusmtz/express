import { defineConfig } from "@apst/oxlint";
import { commonPreset } from "@apst/oxlint/presets/common";
import { nodePreset } from "@apst/oxlint/presets/node";
import { vitestPreset } from "@apst/oxlint/presets/vitest";

export default defineConfig(
    {
        options: {
            typeAware: true,
            typeCheck: true,
        },
        overrides: [
            {
                files: ["examples/express-js/**/*.js"],
                rules: {
                    "typescript/no-unsafe-argument": "off",
                    "typescript/no-unsafe-assignment": "off",
                    "typescript/no-unsafe-call": "off",
                    "typescript/no-unsafe-member-access": "off",
                },
            },
        ],
    },
    [commonPreset(), nodePreset(), vitestPreset()],
);
