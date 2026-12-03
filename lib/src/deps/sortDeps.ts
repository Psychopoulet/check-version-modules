// types & interfaces

    // locals
    import type { iDep } from "./formateDeps";
    import type { iResult } from "./checkDependenciesUpdates";

// module

export default function sortDeps (dependencies: Array<iDep | iResult>): Array<iDep | iResult> {

    return [ ...dependencies ].sort((compared: iDep | iResult, compareTo: iDep | iResult) => {

        // 1 - not dev, not optional, not overrides
        // 2 - dev
        // 3 - optional
        // 4 - overrides

        // if "compared" is production and "compareTo" is not, "compared" first
        if (!compared.dev && !compared.optional && !compared.overrides && (compareTo.dev || compareTo.optional || compareTo.overrides)) {
            return -1; // compared first
        }
        else if (!compareTo.dev && !compareTo.optional && !compareTo.overrides && (compared.dev || compared.optional || compared.overrides)) {
            return 1; // compareTo first
        }

        // if "compared" is dev and "compareTo" is optional or overrides, "compared" first
        else if (compared.dev && (compareTo.optional || compareTo.overrides)) {
            return -1; // compared first
        }
        else if (compareTo.dev && (compared.optional || compared.overrides)) {
            return 1; // compareTo first
        }

        // if "compared" is optional and "compareTo" is overrides, "compared" first
        else if (compared.optional && compareTo.overrides) {
            return -1; // compared first
        }
        else if (compareTo.optional && compared.overrides) {
            return 1; // compareTo first
        }

        // if equality, sort by name

        // if "compared" name is before and "compareTo" name, "compared" first
        else if (compared.name < compareTo.name) {
            return -1;
        }
        else if (compared.name > compareTo.name) {
            return 1;
        }

        // otherwise
        else {
            return 0;
        }

    });

}
