// types & interfaces

    interface iPackageDeps {
        "dependencies"?: Record<string, string>,
        "devDependencies"?: Record<string, string>,
        "optionalDependencies"?: Record<string, string>,
        "overrides"?: Record<string, string>
    }

    export interface iDep {
        "dev": boolean;
        "optional": boolean;
        "overrides": boolean;
        "name": string;
        "version": string;
        "path": string;
    }

// module

export default function formateDeps (packageData: Record<string, unknown>, isThereDev: boolean, isThereOptional: boolean, isThereOverrides: boolean): iDep[] {

    let result: iDep[] = [];

        const {
            dependencies,
            devDependencies,
            optionalDependencies,
            overrides
        }: iPackageDeps = packageData as unknown as iPackageDeps;

        if ("object" === typeof dependencies) {

            result = Object.keys(dependencies).map((dependency: string): iDep => {

                return {
                    "dev": false,
                    "optional": false,
                    "overrides": false,
                    "name": dependency,
                    "version": dependencies[dependency],
                    "path": dependency
                };

            });

        }

        if (isThereDev && "object" === typeof devDependencies) {

            result = result.concat(Object.keys(devDependencies).map((dependency: string): iDep => {

                return {
                    "dev": true,
                    "optional": false,
                    "overrides": false,
                    "name": dependency,
                    "version": devDependencies[dependency],
                    "path": "dev/" + dependency
                };

            }));

        }

        if (isThereOptional && "object" === typeof optionalDependencies) {

            result = result.concat(Object.keys(optionalDependencies).map((dependency: string): iDep => {

                return {
                    "dev": false,
                    "optional": true,
                    "overrides": false,
                    "name": dependency,
                    "version": optionalDependencies[dependency],
                    "path": "optional/" + dependency
                };

            }));

        }

        if (isThereOverrides && "object" === typeof overrides) {

            result = result.concat(Object.keys(overrides).map((dependency: string): iDep => {

                return {
                    "dev": false,
                    "optional": false,
                    "overrides": true,
                    "name": dependency,
                    "version": overrides[dependency],
                    "path": "overrides/" + dependency
                };

            }));

        }

    return result;

}
