import { expect } from '@playwright/test';
import { test } from '../utils/fixtures';


let authToken: string;

test.beforeAll('Get Token', async ({ api }) => {
    console.log('Starting API tests...')
    const tokenResponse = await api
        .path('/users/login')
        .body({
            "user": {
                "email": "faruk@gmail.com",
                "password": "12345678"
            }
        })
        .postRequest(200)

    authToken = 'Token ' + tokenResponse.user.token
    console.log(authToken);
});


test('Get Articals Test', async ({ api }) => {

    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    // console.log(response)
    expect(response.articles.length).toBeLessThanOrEqual(10);
    expect(response.articlesCount).toEqual(10);
})

test('Get Tags Test', async ({ api }) => {

    const response = await api
        .path('/tags')
        .getRequest(200)

    // console.log(response)
    expect(response.tags[0]).toEqual('Test');
    expect(response.tags.length).toBeLessThanOrEqual(10);
})


test('Create and Delete Articals', async ({ api }) => {

    const createArticalResponse = await api
        .path('/articles')
        .headers({ 'Authorization': authToken })
        .body({
            "article": {
                "title": "Test New Cricket", "description": "Cricket",
                "body": "Cricket is the most popular games in south asia.",
                "tagList": ["cricket"]
            }
        })
        .postRequest(201)

    console.log(createArticalResponse)
    expect(createArticalResponse.article.title).toEqual('Test New Cricket');
    const slugId = createArticalResponse.article.slug;

    const articalResponse = await api
        .path('/articles')
        .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(articalResponse.articles[0].title).toEqual('Test New Cricket');


    await api
        .path(`/articles/${slugId}`)
        .headers({ 'Authorization': authToken })
        .deleteRequest(204)

    expect(204).toEqual(204);

    const articalResponseTwo = await api
        .path('/articles')
        .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(articalResponseTwo.articles[0].title).not.toEqual('Test New Cricket');

})




test.only('Create, Update and Delete Articals', async ({ api }) => {

    const createArticalResponse = await api
        .path('/articles')
        .headers({ 'Authorization': authToken })
        .body({
            "article": {
                "title": "Test New Cricket2", "description": "Cricket",
                "body": "Cricket is the most popular games in south asia.",
                "tagList": ["cricket"]
            }
        })
        .postRequest(201)

    console.log(createArticalResponse)
    expect(createArticalResponse.article.title).toEqual('Test New Cricket2');
    const slugId = createArticalResponse.article.slug;


    const updateArticalResponse = await api
        .path(`/articles/${slugId}`)
        .headers({ 'Authorization': authToken })
        .body({
            "article": {
                "title": "Test New Cricket2 New", "description": "Cricket",
                "body": "Cricket is the most popular games in south asia.",
                "tagList": ["cricket"]
            }
        })
        .putRequest(200)

    console.log(updateArticalResponse)
    expect(updateArticalResponse.article.title).toEqual('Test New Cricket2 New');
    const slugIdAfterUpdate = updateArticalResponse.article.slug;



    const articalResponse = await api
        .path('/articles')
        .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(articalResponse.articles[0].title).toEqual('Test New Cricket2 New');


    await api
        .path(`/articles/${slugIdAfterUpdate}`)
        .headers({ 'Authorization': authToken })
        .deleteRequest(204)

    expect(204).toEqual(204);


    const articalResponseTwo = await api
        .path('/articles')
        .headers({ 'Authorization': authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(articalResponseTwo.articles[0].title).not.toEqual('Test New Cricket2 New');

})