import { test, expect } from '@playwright/test';



test.only('Get Tag Test', async ({ request }) => {
  const start = Date.now();
  const tagsResponse = await request.get('https://conduit-api.bondaracademy.com/api/tags')
  const end = Date.now();
  const responseTime = end - start;
  console.log(`Response Time: ${responseTime} ms`);

  const tagsResponseJSON = await tagsResponse.json();
  console.log(tagsResponseJSON);


  expect(tagsResponse.status()).toEqual(200);
  expect(tagsResponseJSON.tags[0]).toEqual('Test');
  expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10);


});

test('Get Articles Test', async ({ request }) => {
  const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
  const articlesResponseJSON = await articlesResponse.json();

  expect(articlesResponse.status()).toEqual(200);
  expect(articlesResponseJSON.articles.length).toBeLessThanOrEqual(10);
  expect(articlesResponseJSON.articlesCount).toEqual(10);
  // expect(articlesResponseJSON.articles[0].title).toEqual('Test Article Title');
  // expect(articlesResponseJSON.articlesCount).toBeGreaterThanOrEqual(1);

  // console.log(articlesResponseJSON);

});



test('Get Single Article Test Login', async ({ request }) => {
  const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": "faruk@gmail.com",
        "password": "12345678"
      }
    }
  })
  const tokenResponseJSON = await tokenResponse.json();
  const authToken = tokenResponseJSON.user.token
  // console.log(authToken);


});



test('Login, create Artical, get artical and delete', async ({ request }) => {

  const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": "faruk@gmail.com",
        "password": "12345678"
      }
    }
  })
  const tokenResponseJSON = await tokenResponse.json();
  const authToken = 'Token ' + tokenResponseJSON.user.token
  // console.log(authToken);

  const uniqueTitle = `Test Cricket ${Date.now()}`;

  const newArticalResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
      "article": {
        "title": uniqueTitle,
        "description": "Cricket",
        "body": "Cricket is the most popular games in south asia.",
        "tagList": [
          "cricket"
        ]
      }
    },
    headers: {
      'Authorization': authToken
    }
  })
  const newArticalResponseJSON = await newArticalResponse.json();
  // console.log(newArticalResponseJSON);
  expect(newArticalResponse.status()).toEqual(201)
  expect(newArticalResponseJSON.article.title).toEqual(uniqueTitle);


  const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
    headers: {
      'Authorization': authToken
    }
  })
  const articlesResponseJSON = await articlesResponse.json();
  expect(articlesResponse.status()).toEqual(200)
  expect(articlesResponseJSON.articles[0].title).toEqual(uniqueTitle);
  // console.log(articlesResponseJSON);


  const slugId = newArticalResponseJSON.article.slug;
  const deleteArticalResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
    headers: {
      'Authorization': authToken
    }
  });
  expect(deleteArticalResponse.status()).toEqual(204);


});



let authToken: string;

test.beforeAll('run before all', async ({request}) => {
  console.log('Starting API tests...');
  const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": "faruk@gmail.com",
        "password": "12345678"
      }
    }
  })
  const tokenResponseJSON = await tokenResponse.json();
  authToken = 'Token ' + tokenResponseJSON.user.token
  // console.log(authToken);
});

test.beforeEach('run beforeEach all', async () => {
  console.log('this is executed before each tests...');
});


test.afterEach('run afterEach all', async () => {
  console.log('this is executed after each tests...');
});

test.afterAll('run after all', async () => {
  console.log('API tests completed.');
});


test('Login, create Artical, update artical, get artical and delete', async ({ request }) => {

  // const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
  //   data: {
  //     "user": {
  //       "email": "faruk@gmail.com",
  //       "password": "12345678"
  //     }
  //   }
  // })
  // const tokenResponseJSON = await tokenResponse.json();
  // const authToken = 'Token ' + tokenResponseJSON.user.token
  // // console.log(authToken);


  const newArticalResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
      "article": {
        "title": "Test New Cricket",
        "description": "Cricket",
        "body": "Cricket is the most popular games in south asia.",
        "tagList": [
          "cricket"
        ]
      }
    },
    headers: {
      'Authorization': authToken
    }
  })
  const newArticalResponseJSON = await newArticalResponse.json();
  // console.log(newArticalResponseJSON);
  expect(newArticalResponse.status()).toEqual(201)
  expect(newArticalResponseJSON.article.title).toEqual('Test New Cricket');
  const slugId = newArticalResponseJSON.article.slug;


  const updateArticalResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
    data: {
      "article": {
        "title": "Update whsqdwj ihiuhji hjbh123",
        "description": "dsf sdgssg456",
        "body": "fgdfg hjbh dfgsdf789",
        "tagList": [
          "a",
          "d",
          "g",
          "s",
          "fg",
          "er",
          "rg"
        ],
      }
    },
    headers: {
      'Authorization': authToken
    }
  })
  const updateArticalResponseJSON = await updateArticalResponse.json();
  // console.log(updateArticalResponseJSON);
  expect(updateArticalResponse.status()).toEqual(200)
  expect(updateArticalResponseJSON.article.title).toEqual('Update whsqdwj ihiuhji hjbh123');
  const slugIdAfterUpdate = updateArticalResponseJSON.article.slug;


  const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
    headers: {
      'Authorization': authToken
    }
  })
  const articlesResponseJSON = await articlesResponse.json();
  expect(articlesResponse.status()).toEqual(200)
  expect(articlesResponseJSON.articles[0].title).toEqual('Update whsqdwj ihiuhji hjbh123');
  // console.log(articlesResponseJSON);


  const deleteArticalResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugIdAfterUpdate}`, {
    headers: {
      'Authorization': authToken
    }
  });
  expect(deleteArticalResponse.status()).toEqual(204);


});



