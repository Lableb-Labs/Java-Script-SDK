import { v4 as generateUUID } from 'uuid';
import { generate } from "randomstring";
import { LablebRequestBuilder } from '../main/main.request';
import { MESSAGES } from '../../config/messages';
import { BatchSearchFeedbackRequestParams, SingleSearchFeedbackRequestParams } from './search-feedback.request.type';
import { GlobalRequestOptions, LablebRequestBuilderType } from '../main/main.request.type';


describe('Missing required fields', () => {

    test('missing feedback documents', async () => {
        try {

            const searchFeedbackOptions: any = {
                APIKey: generateUUID(),
                platformName: generate(),
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);


        } catch (error) {
            expect(error.message).toEqual(MESSAGES.FEEDBACK_DOCUMENTS_ARE_REQUIRED)
        }
    });


    test('missing feedback documents in batch', async () => {
        try {

            const searchFeedbackOptions: any = {
                APIKey: generateUUID(),
                platformName: generate(),
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.batch(searchFeedbackOptions);


        } catch (error) {
            expect(error.message).toEqual(MESSAGES.FEEDBACK_DOCUMENTS_ARE_REQUIRED)
        }
    });



    test('missing platform name', async () => {
        try {

            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                APIKey: generateUUID(),
                documentFeedback: {
                    query: generate(),
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);


        } catch (error) {
            expect(error.message).toEqual(MESSAGES.PLATFORM_NAME_IS_REQUIRED)
        }
    });


    test('missing platform name in batch', async () => {
        try {

            const searchFeedbackOptions: BatchSearchFeedbackRequestParams = {
                APIKey: generateUUID(),
                documentsFeedbacks: [{ query: generate() }],
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.batch(searchFeedbackOptions);


        } catch (error) {
            expect(error.message).toEqual(MESSAGES.PLATFORM_NAME_IS_REQUIRED)
        }
    });




    test('missing api key', async () => {
        try {

            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generateUUID(),
                documentFeedback: {
                    query: generate(),
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);


        } catch (error) {
            expect([
                MESSAGES.API_KEY_IS_REQUIRED,
            ]).toContain(error.message);
        }
    });


    test('missing api key in batch', async () => {
        try {

            const searchFeedbackOptions: BatchSearchFeedbackRequestParams = {
                platformName: generateUUID(),
                documentsFeedbacks: [{ query: generate() }],
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.batch(searchFeedbackOptions);


        } catch (error) {
            expect([
                MESSAGES.API_KEY_IS_REQUIRED,
            ]).toContain(error.message);
        }
    });

});

describe('Passing required fields and compare', () => {

    test('passing only required fields', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            platformName: generate(),
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const lablebRequest = await LablebRequestBuilder();
        const { url, method, headers, params, body } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${searchFeedbackOptions.platformName}/indices/${process.env.GLOBAL_DEFAULT_INDEX_NAME}/search/${process.env.GLOBAL_DEFAULT_SEARCH_HANDLER}/feedback/hits`;

        expect(expectedURL).toEqual(url);
        expect(method).toEqual('POST');

        expect(params.apikey).toEqual(searchFeedbackOptions.APIKey);

        expect(body).toEqual([searchFeedbackOptions.documentFeedback]);
    });
});


describe('Passing optional fields and compare', () => {


    test('passing all optional fields', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            platformName: generate(),
            APIKey: generateUUID(),
            indexName: generate(),
            searchHandler: generate(),
            documentFeedback: {
                query: generate(),
                itemId: 3,
                itemOrder: 5,
                sessionId: generate(),
                url: 'https://www.example.com',
                userCountry: 'AF',
                userId: '42',
                userIp: '192.168.1.1'
            }
        };

        const lablebRequest = await LablebRequestBuilder();
        const { url, method, headers, params, body } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${searchFeedbackOptions.platformName}/indices/${searchFeedbackOptions.indexName}/search/${searchFeedbackOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
        expect(method).toEqual('POST');


        expect(params.apikey).toEqual(searchFeedbackOptions.APIKey);

        expect(body).toEqual([{
            ...searchFeedbackOptions.documentFeedback,
            itemId: '3'
        }]);
    });
});




describe('passing public/private options', () => {

    const globalOptions: GlobalRequestOptions = {
        indexName: generate(),
        APIKey: generateUUID(),
        searchHandler: generate(),
        platformName: generate(),
    }

    let lablebRequest: LablebRequestBuilderType;

    beforeAll(async () => {
        lablebRequest = await LablebRequestBuilder(globalOptions);
    });

    test('using public index name', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const { url } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${globalOptions.platformName}/indices/${globalOptions.indexName}/search/${globalOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
    });


    test('using private index name', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            indexName: generate(),
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const { url } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${globalOptions.platformName}/indices/${searchFeedbackOptions.indexName}/search/${globalOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
    });


    test('using public platform name', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const { url } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${globalOptions.platformName}/indices/${globalOptions.indexName}/search/${globalOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
    });


    test('using private platform name', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            platformName: generate(),
            indexName: generate(),
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const { url } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${searchFeedbackOptions.platformName}/indices/${searchFeedbackOptions.indexName}/search/${globalOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
    });


    test('using public search handler', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const { url } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${globalOptions.platformName}/indices/${globalOptions.indexName}/search/${globalOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
    });


    test('using private search handler', async () => {

        const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
            searchHandler: generate(),
            APIKey: generateUUID(),
            documentFeedback: {
                query: generate(),
            }
        };

        const { url } = await lablebRequest.feedback.search.single(searchFeedbackOptions);

        const expectedURL = `${process.env.API_BASE_URL}/projects/${globalOptions.platformName}/indices/${globalOptions.indexName}/search/${searchFeedbackOptions.searchHandler}/feedback/hits`;

        expect(expectedURL).toEqual(url);
    });



});




describe('Validate bad inputs', () => {

    test('invalid document id', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    itemId: 42.2,
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.IS_INVALID_DOCUMENT_ID)
        }
    });


    test('invalid document order', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    itemOrder: 5.2,
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.ITEM_ORDER_IS_NOT_INTEGER)
        }
    });


    test('invalid document url', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    url: 'https:www.example.com',
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.URL_IS_NOT_VALID)
        }
    });



    test('invalid user id', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    userId: true as any,
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.INVALID_USER_ID)
        }
    });


    test('invalid user ip', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    userIp: '455.168.1.1'
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.INVALID_IP_ADDRESS)
        }
    });



    test('invalid user country 1', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    userCountry: '',
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.COUNTRY_NAME_LENGTH_IS_INVALID)
        }
    });


    test('invalid user country 2', async () => {
        try {
            const searchFeedbackOptions: SingleSearchFeedbackRequestParams = {
                platformName: generate(),
                APIKey: generateUUID(),
                indexName: generate(),
                searchHandler: generate(),
                documentFeedback: {
                    query: generate(),
                    userCountry: 'VSX',
                }
            };

            const lablebRequest = await LablebRequestBuilder();
            await lablebRequest.feedback.search.single(searchFeedbackOptions);
        } catch (error) {
            expect(error.message).toEqual(MESSAGES.COUNTRY_NAME_LENGTH_IS_INVALID)
        }
    });
});
