import { GlobalRequestOptions } from "../../request/main/main.request.type";
import { RecommendRequestParams } from "../../request/recommend/recommend.request.type";
import { LablebAPIResponseWrapper } from "../lableb-client/lableb-client.type";
import { RecommendResponse, RecommendResponseWithFeedback } from "./recommend.type";
export declare function injectFeedbackDataIntoRecommendResponse({ globalOptions, recommendOptions, recommendResponse }: {
    recommendOptions: RecommendRequestParams;
    recommendResponse: LablebAPIResponseWrapper<RecommendResponse>;
    globalOptions: GlobalRequestOptions;
}): LablebAPIResponseWrapper<RecommendResponseWithFeedback>;
