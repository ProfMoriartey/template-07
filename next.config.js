/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
    images: {
        // Add the host of any remote screenshots here (e.g. your UploadThing or CDN host).
        // Local images in /public need no entry.
        remotePatterns: [],
      },
};

export default config;
