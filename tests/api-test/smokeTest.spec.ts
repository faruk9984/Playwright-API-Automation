
// import { expect } from '@playwright/test';
import { test } from '../../utils/fixtures';
import { APILogger } from '../../utils/logger';
import { expect } from '../../utils/custom-exptect';
import { createToken } from '../../helpers/createToken';
import { validateSchema } from '../../utils/schema-validator';
import articleRequestPayload from '../../request-objects/POST-article.json'
import { faker } from '@faker-js/faker';
import { getNewRandomArticle } from '../../utils/data-generator';

// let authToken: string;

// test.beforeAll('Get Token', async ({ api, config }) => {
//     console.log('Starting API tests...')
//     // const tokenResponse = await api
//     //     .path('/users/login')
//     //     .body({
//     //         "user": {
//     //             "email": config.userEmail,
//     //             "password": config.userPassword
//     //         }
//     //     })
//     //     .postRequest(200)
//     // authToken = 'Token ' + tokenResponse.user.token
//     // console.log(authToken);
//     // console.log(tokenResponse.user)

//     // authToken = await createToken(api, config.userEmail, config.userPassword);

//     authToken = await createToken(config.userEmail, config.userPassword);
//     console.log(authToken);
// });


test.only('Get Articals Test', async ({ api }: { api: any }) => {

    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .clearAuth()
        .getRequest(200)

    // console.log(response)
    // expect(response.articles.length).toBeLessThanOrEqual(10);
    // expect(response.articlesCount).not.shouldEqual(10);
    // expect(response.articlesCount).toEqual(10);

    await expect(response).shouldMatchSchema('articles', 'GET_articles'); // This will validate against the existing schema
    // await expect(response).shouldMatchSchema('articles', 'GET_articles', true); // This will create the schema if it doesn't exist, or validate against it if it does

    expect(response.articles.length).shouldBeLessThanOrEqualEqual(10);
    expect(response.articlesCount).shouldEqual(10);



    const response2 = await api
        .path('/tags')
        .getRequest(200)

    // console.log(response)
    expect(response2.tags[0]).shouldEqual('Test');
    expect(response2.tags.length).shouldBeLessThanOrEqualEqual(10);


})

test('Get Tags Test', async ({ api }: { api: any }) => {

    const response = await api
        .path('/tags')
        .getRequest(200)

    // await validateSchema('tags', 'GET_tags', response);
    // expect(response).shouldMatchSchema('tags', 'GET_tags');

    // await expect(response).shouldMatchSchema('tags', 'GET_tags');  // This will validate against the existing schema
    await expect(response).shouldMatchSchema('tags', 'GET_tags', true);   // This will create the schema if it doesn't exist, or validate against it if it does

    // console.log(response)
    expect(response.tags[0]).shouldEqual('Test');
    expect(response.tags.length).shouldBeLessThanOrEqualEqual(10);
    // expect(response.tags[0]).toEqual('Test');
    // expect(response.tags.length).toBeLessThanOrEqual(10);

})


test('Create and Delete Articals', async ({ api }: { api: any }) => {
    // const articleTitle = faker.lorem.sentence(5);
    // const articleRequest = JSON.parse(JSON.stringify(articleRequestPayload)) // Deep clone the original payload
    // articleRequest.article.title = "This is an object title"
    const articleRequest = getNewRandomArticle()


    const createArticalResponse = await api
        .path('/articles')
        // .headers({ 'Authorization': authToken })
        .body(articleRequest)
        .postRequest(201)

    console.log(createArticalResponse)
    await expect(createArticalResponse).shouldMatchSchema('articles', 'POST_articles'); // This will validate against the existing schema
    // await expect(createArticalResponse).shouldMatchSchema('articles', 'POST_articles', true); // This will create the schema if it doesn't exist, or validate against it if it does

    // expect(createArticalResponse.article.title).toEqual('Test New Cricket');
    // expect(createArticalResponse.article.title).shouldEqual('This is an object title');
    expect(createArticalResponse.article.title).shouldEqual(articleRequest.article.title);

    const slugId = createArticalResponse.article.slug;

    const articalResponse = await api
        .path('/articles')
        // .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    // expect(articalResponse.articles[0].title).shouldEqual('This is an object title');
    expect(articalResponse.articles[0].title).shouldEqual(articleRequest.article.title);

    // expect(articalResponse.articles[0].title).toEqual('Test New Cricket');



    await api
        .path(`/articles/${slugId}`)
        // .headers({ 'Authorization': authToken })
        .deleteRequest(204)

    expect(204).shouldEqual(204);
    // expect(204).toEqual(204);


    const articalResponseTwo = await api
        .path('/articles')
        // .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    // expect(articalResponseTwo.articles[0].title).not.shouldEqual('This is an object title');
    expect(articalResponseTwo.articles[0].title).not.shouldEqual(articleRequest.article.title);
    // expect(articalResponseTwo.articles[0].title).not.toEqual('Test New Cricket');

})




test('Create, Update and Delete Articals', async ({ api }: { api: any }) => {
    const articleTitle = faker.lorem.sentence(5);
    const articleRequest = JSON.parse(JSON.stringify(articleRequestPayload)) // Deep clone the original payload
    articleRequest.article.title = articleTitle

    const createArticalResponse = await api
        .path('/articles')
        // .headers({ 'Authorization': authToken })
        .body(articleRequest)
        .postRequest(201)

    console.log(createArticalResponse)
    // expect(createArticalResponse.article.title).toEqual('Test New Cricket2');
    expect(createArticalResponse.article.title).shouldEqual(articleTitle);
    const slugId = createArticalResponse.article.slug;

    const articleTitle2 = faker.lorem.sentence(5);
    articleRequest.article.title = articleTitle2



    const updateArticalResponse = await api
        .path(`/articles/${slugId}`)
        // .headers({ 'Authorization': authToken })
        .body(articleRequest)
        .putRequest(200)

    console.log(updateArticalResponse)
    expect(updateArticalResponse.article.title).shouldEqual(articleTitle2);
    // expect(updateArticalResponse.article.title).toEqual('Test New Cricket2 New');
    const slugIdAfterUpdate = updateArticalResponse.article.slug;



    const articalResponse = await api
        .path('/articles')
        // .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(articalResponse.articles[0].title).shouldEqual(articleTitle2);
    // expect(articalResponse.articles[0].title).toEqual('Test New Cricket2 New');


    await api
        .path(`/articles/${slugIdAfterUpdate}`)
        // .headers({ 'Authorization': authToken })
        .deleteRequest(204)

    // expect(204).shouldEqual(204);
    expect(204).toEqual(204);


    const articalResponseTwo = await api
        .path('/articles')
        // .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(articalResponseTwo.articles[0].title).not.shouldEqual(articleTitle2);
    // expect(articalResponseTwo.articles[0].title).not.toEqual('Test New Cricket2 New');


})




// test.only('Logger', async () => {

//     const logger = new APILogger()
//     const logger2 = new APILogger()

//     logger.logRequest('POST', 'https://test.com/api', { Authorization: 'token' }, { foo: 'bar' })
//     logger.logResponse(200, { foo: 'bar' })

//     logger2.logRequest('POST', 'https://test.com/api123', { Authorization: 'token' }, { foo: 'bar' })
//     logger2.logResponse(200, { foo: 'bar' })

//     const logs = logger.getRecentLogs()
//     console.log(logs)
//     const logs2 = logger2.getRecentLogs()
//     console.log(logs2)
// })


