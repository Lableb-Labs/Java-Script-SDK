import { BaseRequestParams, BuildRequestResult } from "../../types";

export interface SelectedFacets {
    [key: string]: string[],
}


export interface SearchByIdRequestParams extends BaseRequestParams {

    /**
     * your search API Key copied from [Lableb Dashboard](https://dashboard.lableb.com)
     */
    APIKey?: string,

    /*
     * Document Id
     */
    id: string,
}


export interface SearchByIdRequestResult extends BuildRequestResult {

    params:
    Omit<SearchByIdRequestParams, "platformName" | "APIKey" | "indexName" | "id">
    &
    {
        apikey?: string,
    },
}
