import { SearchByIdRequestParams } from "../../request/search-by-id/search-by-id.request.type";
import { LablebAPIResponseWrapper, LablebSDKContext } from "../lableb-client/lableb-client.type";
import { SearchByIdResponse } from "./search-by-id.type";
/**
 * call the api(including creating the request and intercept the response)
 * then inject the feedback data in
 */
export declare function lablebClientSearchById(this: LablebSDKContext, searchOptions: SearchByIdRequestParams): Promise<LablebAPIResponseWrapper<SearchByIdResponse>>;
