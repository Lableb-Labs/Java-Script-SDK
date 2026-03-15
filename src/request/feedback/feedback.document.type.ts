import { OptionalBaseRequestParams } from "../../types";

export interface FeedbackDocument extends Omit<OptionalBaseRequestParams, "sessionIdGenerator"> {
    query: string
    url?: string,
    itemId?: string | number,

    itemOrder?: number,
}


export interface RecommendFeedbackDocument extends Omit<FeedbackDocument, "query" | "url" | "itemId"> {

    sourceId: number | string,
    sourceTitle?: string,
    sourceUrl?: string,

    targetId: number | string,
    targetTitle?: string,
    targetUrl?: string,
}