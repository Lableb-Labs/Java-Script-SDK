import { FeedbackDocument, RecommendFeedbackDocument } from "../../request/feedback/feedback.document.type";
import { GlobalRequestOptions, LablebRequestBuilderType } from "../../request/main/main.request.type";
import { AxiosInterceptorOptions } from 'axios';

export interface LablebDocument {
    id: string,
    [key: string]: any,
}

export interface LablebDocumentInput {
    id: string | number,
    [key: string]: any,
}

export interface LablebDocumentWithFeedback {
    id: string,
    feedback: FeedbackDocument,
    [key: string]: any,
}

export interface LablebDocumentWithRecommendFeedback {
    id: string,
    feedback: RecommendFeedbackDocument,
    [key: string]: any,
}

export interface LablebSDKtInterceptor<T, V> {
    request: {
        onFulfilled?: (value: V) => T | Promise<T>,
        onRejected?: (error: any) => any,
        options?: AxiosInterceptorOptions
    },
    response: {
        onFulfilled?: (value: V) => T | Promise<T>,
        onRejected?: (error: any) => any,
        options?: AxiosInterceptorOptions
    }
}


export interface LablebSDKContext {
    requestBuilder: LablebRequestBuilderType,
    globalOptions: GlobalRequestOptions,
}

export interface LablebAPIResponseWrapper<T> {
    time: number,
    code: number,
    response: T
}
