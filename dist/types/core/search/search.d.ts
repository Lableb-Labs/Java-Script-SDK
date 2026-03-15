import { SearchRequestParams } from "../../request/search/search.request.type";
import { LablebAPIResponseWrapper, LablebSDKContext } from "../lableb-client/lableb-client.type";
import { SearchResponseWithFeedback } from "./search.type";
/**
 * call the api(including creating the request and intercept the response)
 * then inject the feedback data in
 */
export declare function lablebClientSearch(this: LablebSDKContext, searchOptions: SearchRequestParams): Promise<LablebAPIResponseWrapper<SearchResponseWithFeedback>>;
