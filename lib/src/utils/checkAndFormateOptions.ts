// deps

    // locals
    import checkBoolean from "./checkBoolean";
    import checkNpmrcFile from "./checkNpmrcFile";
    import checkNonNullPureObject from "./checkNonNullPureObject";

// types & interfaces

    // locals
    import type { iOptions, iFormattedOptions } from "../checkVersionModule";

// consts

    const DEFAULT_OPTIONS: iFormattedOptions = {
        "failAtMajor": true,
        "failAtMinor": true,
        "failAtPatch": false,
        "dev": true,
        "optional": true,
        "overrides": true,
        "npmrcFile": ""
    };

// module

export default function checkAndFormateOptions (options: iOptions = DEFAULT_OPTIONS): Promise<iFormattedOptions> {

    return checkNonNullPureObject(options).then((): Promise<void> => {

        options.failAtMajor = "undefined" === typeof options.failAtMajor ? DEFAULT_OPTIONS.failAtMajor : options.failAtMajor;
        options.failAtMinor = "undefined" === typeof options.failAtMinor ? DEFAULT_OPTIONS.failAtMinor : options.failAtMinor;
        options.failAtPatch = "undefined" === typeof options.failAtPatch ? DEFAULT_OPTIONS.failAtPatch : options.failAtPatch;
        options.dev = "undefined" === typeof options.dev ? DEFAULT_OPTIONS.dev : options.dev;
        options.optional = "undefined" === typeof options.optional ? DEFAULT_OPTIONS.optional : options.optional;
        options.overrides = "undefined" === typeof options.overrides ? DEFAULT_OPTIONS.overrides : options.overrides;
        options.npmrcFile = "undefined" === typeof options.npmrcFile ? DEFAULT_OPTIONS.npmrcFile : options.npmrcFile;

        return checkBoolean(options.failAtMajor);

    }).then((): Promise<void> => {

        return checkBoolean(options.failAtMinor);

    }).then((): Promise<void> => {

        return checkBoolean(options.failAtPatch);

    }).then((): Promise<void> => {

        return checkBoolean(options.dev);

    }).then((): Promise<void> => {

        return checkBoolean(options.optional);

    }).then((): Promise<void> => {

        return checkBoolean(options.overrides);

    }).then((): Promise<void> => {

        return checkNpmrcFile(options.npmrcFile);

    }).then((): Promise<iFormattedOptions> => {

        return Promise.resolve(options as iFormattedOptions);

    });

}
