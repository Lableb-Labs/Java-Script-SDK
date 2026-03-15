export declare type ALLOWED_HTTP_METHOD = 'GET' | 'POST' | 'PUT' | 'DELETE';
export interface LablebHttpClientParams {
    method: ALLOWED_HTTP_METHOD;
    url: string;
    body?: any;
    params?: any;
    headers?: any;
}
