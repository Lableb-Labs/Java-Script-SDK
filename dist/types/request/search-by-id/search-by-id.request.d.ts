import { GlobalRequestOptions } from '../main/main.request.type';
import { SearchByIdRequestParams, SearchByIdRequestResult } from './search-by-id.request.type';
export declare function buildSearchByIdRequest(this: GlobalRequestOptions, params: SearchByIdRequestParams): Promise<SearchByIdRequestResult>;
