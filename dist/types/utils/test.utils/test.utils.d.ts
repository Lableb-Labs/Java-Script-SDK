import { AutocompleteRequestParams } from "../../request/autocomplete/autocomplete.request.type";
import { GlobalRequestOptions } from "../../request/main/main.request.type";
import { RecommendRequestParams } from "../../request/recommend/recommend.request.type";
import { SearchByIdRequestParams } from "../../request/search-by-id/search-by-id.request.type";
import { SearchRequestParams } from "../../request/search/search.request.type";
export declare function createAndTestSearchByIdURL({ expectedURL, globalOptions, searchOptions, }: {
    searchOptions: SearchByIdRequestParams;
    globalOptions: GlobalRequestOptions;
    expectedURL: string;
}): Promise<void>;
export declare function createAndTestSearchURL({ expectedURL, globalOptions, searchOptions, }: {
    searchOptions: SearchRequestParams;
    globalOptions: GlobalRequestOptions;
    expectedURL: string;
}): Promise<void>;
export declare function createAndTestAutocompleteURL({ expectedURL, globalOptions, autocompleteOptions, }: {
    autocompleteOptions: AutocompleteRequestParams;
    globalOptions: GlobalRequestOptions;
    expectedURL: string;
}): Promise<void>;
export declare function createAndTestRecommendURL({ expectedURL, globalOptions, recommendOptions, }: {
    recommendOptions: RecommendRequestParams;
    globalOptions: GlobalRequestOptions;
    expectedURL: string;
}): Promise<void>;
