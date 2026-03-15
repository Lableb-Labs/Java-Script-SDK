import { GlobalRequestOptions } from '../main/main.request.type';
import { SearchRequestParams, SearchRequestResult } from './search.request.type';
export declare function buildSearchRequest(this: GlobalRequestOptions, params: SearchRequestParams): Promise<SearchRequestResult>;
