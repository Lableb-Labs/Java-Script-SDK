import { AutocompleteRequestParams } from "../../request/autocomplete/autocomplete.request.type";
import { GlobalRequestOptions } from "../../request/main/main.request.type";
import { LablebAPIResponseWrapper } from "../lableb-client/lableb-client.type";
import { AutocompleteResponse, AutocompleteResponseWithFeedback } from "./autocomplete.type";
export declare function injectFeedbackDataIntoAutocompleteResponse({ autocompleteOptions, globalOptions, autocompleteResponse, }: {
    autocompleteOptions: AutocompleteRequestParams;
    autocompleteResponse: LablebAPIResponseWrapper<AutocompleteResponse>;
    globalOptions: GlobalRequestOptions;
}): LablebAPIResponseWrapper<AutocompleteResponseWithFeedback>;
