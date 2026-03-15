import { GlobalRequestOptions } from "../../request/main/main.request.type";
import { SearchRequestParams } from "../../request/search/search.request.type";
import { LablebAPIResponseWrapper } from "../lableb-client/lableb-client.type";
import { SearchResponse, SearchResponseWithFeedback } from "./search.type";
export declare function injectFeedbackDataIntoSearchResponse({ globalOptions, searchOptions, searchResponse }: {
    searchOptions: SearchRequestParams;
    searchResponse: LablebAPIResponseWrapper<SearchResponse>;
    globalOptions: GlobalRequestOptions;
}): LablebAPIResponseWrapper<SearchResponseWithFeedback>;
