import { BuildRequestResult } from "../../types";


export interface DeleteRequestParams {

    /** your indexing API Key copied from [Lableb Dashboard](https://dashboard.lableb.com) */
    indexingAPIKey?: string,

    /** your platform name in small-letters */
    platformName?: string,

    /** the used index name for the index function */
    indexName?: string,

    /** document(data) Id you want to remove from Lableb's Cloud */
    documentId: number | string,
}


export interface DeleteRequestResult extends BuildRequestResult {

    params: {
        apikey?: string,
    },

}
