// deps

    // natives
    const { join } = require("node:path");
    const { strictEqual } = require("node:assert");

    // internal
    const sortDeps = require(join(__dirname, "..", "lib", "src", "deps", "sortDeps.ts")).default;

// tests

describe("sortDeps", () => {

    it("should test sort by dev 1", () => {

        const data = [
            {
                "dev": false,
                "name": "test1",
                "version": "1.1.1"
            },
            {
                "dev": true,
                "name": "test2",
                "version": "1.1.1"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(typeof sorted, "object");
        strictEqual(sorted instanceof Array, true);
        strictEqual(sorted.length, 2);

        strictEqual(sorted[0].name, "test1");
        strictEqual(sorted[1].name, "test2");

    });

    it("should test sort by dev 2", () => {

        const data = [
            {
                "dev": true,
                "name": "test2",
                "version": "1.1.1"
            },
            {
                "dev": false,
                "name": "test1",
                "version": "1.1.1"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(typeof sorted, "object");
        strictEqual(sorted instanceof Array, true);
        strictEqual(sorted.length, 2);

        strictEqual(sorted[0].name, "test1");
        strictEqual(sorted[1].name, "test2");

    });

    it("should test sort by name 1", () => {

        const data = [
            {
                "dev": false,
                "name": "test1",
                "version": "1.1.1"
            },
            {
                "dev": false,
                "name": "test2",
                "version": "1.1.1"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(typeof sorted, "object");
        strictEqual(sorted instanceof Array, true);
        strictEqual(sorted.length, 2);

        strictEqual(sorted[0].name, "test1");
        strictEqual(sorted[1].name, "test2");

    });

    it("should test sort by name 2", () => {

        const data = [
            {
                "dev": false,
                "name": "test2",
                "version": "1.1.1"
            },
            {
                "dev": false,
                "name": "test1",
                "version": "1.1.1"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(typeof sorted, "object");
        strictEqual(sorted instanceof Array, true);
        strictEqual(sorted.length, 2);

        strictEqual(sorted[0].name, "test1");
        strictEqual(sorted[1].name, "test2");

    });

    it("should sort a dev dependency before an optional dependency", () => {

        const data = [
            {
                "dev": false,
                "optional": true,
                "name": "optional-dep",
                "version": "1.0.0"
            },
            {
                "dev": true,
                "optional": false,
                "name": "dev-dep",
                "version": "1.0.0"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(sorted[0].name, "dev-dep");
        strictEqual(sorted[1].name, "optional-dep");

    });

    it("should sort production, then dev, then optional, then overrides", () => {

        const data = [
            {
                "dev": false,
                "optional": true,
                "overrides": false,
                "name": "a-optional",
                "version": "1.0.0"
            },
            {
                "dev": true,
                "optional": false,
                "overrides": false,
                "name": "b-dev",
                "version": "1.0.0"
            },
            {
                "dev": false,
                "optional": false,
                "overrides": true,
                "name": "c-overrides",
                "version": "1.0.0"
            },
            {
                "dev": false,
                "optional": false,
                "overrides": false,
                "name": "d-prod",
                "version": "1.0.0"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(sorted[0].name, "d-prod");
        strictEqual(sorted[1].name, "b-dev");
        strictEqual(sorted[2].name, "a-optional");
        strictEqual(sorted[3].name, "c-overrides");

    });

    it("should sort a dev dependency before an optional dependency when the dev dependency is listed first", () => {

        const data = [
            {
                "dev": true,
                "optional": false,
                "overrides": false,
                "name": "dev-dep",
                "version": "1.0.0"
            },
            {
                "dev": false,
                "optional": true,
                "overrides": false,
                "name": "optional-dep",
                "version": "1.0.0"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(sorted[0].name, "dev-dep");
        strictEqual(sorted[1].name, "optional-dep");

    });

    it("should sort a dev dependency before an overrides dependency when the dev dependency is listed first", () => {

        const data = [
            {
                "dev": true,
                "optional": false,
                "overrides": false,
                "name": "dev-dep",
                "version": "1.0.0"
            },
            {
                "dev": false,
                "optional": false,
                "overrides": true,
                "name": "overrides-dep",
                "version": "1.0.0"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(sorted[0].name, "dev-dep");
        strictEqual(sorted[1].name, "overrides-dep");

    });

    it("should sort an optional dependency before an overrides dependency when the overrides dependency is listed first", () => {

        const data = [
            {
                "dev": false,
                "optional": false,
                "overrides": true,
                "name": "overrides-dep",
                "version": "1.0.0"
            },
            {
                "dev": false,
                "optional": true,
                "overrides": false,
                "name": "optional-dep",
                "version": "1.0.0"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(sorted[0].name, "optional-dep");
        strictEqual(sorted[1].name, "overrides-dep");

    });

    it("should test same package", () => {

        const data = [
            {
                "dev": false,
                "name": "test1",
                "version": "1.1.1"
            },
            {
                "dev": false,
                "name": "test1",
                "version": "1.1.1"
            }
        ];

        const sorted = sortDeps(data);

        strictEqual(typeof sorted, "object");
        strictEqual(sorted instanceof Array, true);
        strictEqual(sorted.length, 2);

        strictEqual(sorted[0].name, "test1");
        strictEqual(sorted[1].name, "test1");

    });

});
