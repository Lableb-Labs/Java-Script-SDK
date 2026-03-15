import { SelectedFacets } from "../../request/search/search.request.type";
export declare function camelCaseToSnackCaseObject(object: any): any;
/**
 * convert a facets object shape into a string or repeated facets string like
 * 'tags=greeting&tags=hello'
 */
export declare function convertFacetsObjectIntoString(facets: SelectedFacets): string;
